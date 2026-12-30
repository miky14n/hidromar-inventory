import "server-only";
import { randomUUID } from "node:crypto";
import { getDb, getPool } from "@/app/api/_lib/db";
import type { RepositorioIngresos, TransaccionIngreso } from "./dominio";

export async function obtenerPreciosIngresos() {
  const sql = getDb();
  const filas = await sql`SELECT pp.product_id::text AS "productoId", pt.code AS tipo, pp.amount_per_base_unit::text AS precio
    FROM product_price pp JOIN price_type pt ON pt.id=pp.price_type_id
    WHERE pt.code IN ('warehouse', 'public', 'wholesale') AND pp.currency='BOB'
      AND pp.valid_from<=now() AND (pp.valid_to IS NULL OR pp.valid_to>now())`;
  return filas.map((fila) => ({ productoId: String(fila.productoId), tipo: String(fila.tipo), precio: String(fila.precio) }));
}

export const repositorioIngresosNeon: RepositorioIngresos = {
  async transaccion<T>(accion: (tx: TransaccionIngreso) => Promise<T>): Promise<T> {
    const pool = getPool(); let client;
    try {
      client = await pool.connect(); await client.query("BEGIN"); await client.query("SELECT pg_advisory_xact_lock(72134001)");
      const db = client;
      const tx: TransaccionIngreso = {
        async existeUbicacion(nombre) { return (await db.query("SELECT id FROM location WHERE lower(name) = lower($1)", [nombre])).rows.length > 0; },
        async crearUbicacion(nombre, tipo) { await db.query("INSERT INTO location (name, location_type) VALUES ($1,$2)", [nombre, tipo]); },
        async ubicacionActiva(id) { return (await db.query("SELECT id FROM location WHERE id = $1 AND active", [id])).rows.length > 0; },
        async productoActivo(id) { return (await db.query("SELECT id FROM product WHERE id = $1 AND active", [id])).rows.length > 0; },
        async confirmarUnidad(productoId, nombre) {
          const producto = await db.query("SELECT base_unit_id::text AS unidad FROM product WHERE id=$1 AND active FOR UPDATE", [productoId]);
          if (!producto.rows.length) return false;
          if (producto.rows[0].unidad) return true;
          if (!nombre) return false;
          let unidad = await db.query("SELECT id FROM unit WHERE lower(name)=lower($1) ORDER BY id LIMIT 1", [nombre]);
          if (!unidad.rows.length) unidad = await db.query("INSERT INTO unit (name, code) VALUES ($1,$2) RETURNING id", [nombre, randomUUID()]);
          await db.query("UPDATE product SET base_unit_id=$2 WHERE id=$1 AND base_unit_id IS NULL", [productoId, unidad.rows[0].id]);
          await db.query("INSERT INTO product_presentation (product_id, unit_id, base_units_per_presentation) VALUES ($1,$2,1)", [productoId, unidad.rows[0].id]);
          return true;
        },
        async crearProducto(datos) {
          const valor = (campo: string) => (datos[campo] ?? "").trim();
          async function catalogo(tabla: "family" | "product_group" | "subgroup" | "unit", nombre: string, parent?: string) {
            const consultas = {
              family: ["SELECT id FROM family WHERE lower(name) = lower($1) ORDER BY id LIMIT 1", "INSERT INTO family (name) VALUES ($1) RETURNING id"],
              product_group: ["SELECT id FROM product_group WHERE lower(name) = lower($1) AND family_id = $2 ORDER BY id LIMIT 1", "INSERT INTO product_group (name, family_id) VALUES ($1, $2) RETURNING id"],
              subgroup: ["SELECT id FROM subgroup WHERE lower(name) = lower($1) AND product_group_id = $2 ORDER BY id LIMIT 1", "INSERT INTO subgroup (name, product_group_id) VALUES ($1, $2) RETURNING id"],
              unit: ["SELECT id FROM unit WHERE lower(name) = lower($1) ORDER BY id LIMIT 1", "INSERT INTO unit (name, code) VALUES ($1, $2) RETURNING id"],
            };
            const args = parent ? [nombre, parent] : [nombre];
            const encontrado = await db.query(consultas[tabla][0], args);
            if (encontrado.rows.length) return String(encontrado.rows[0].id);
            return String((await db.query(consultas[tabla][1], tabla === "unit" ? [nombre, randomUUID()] : args)).rows[0].id);
          }
          const nombreFamilia = valor("family");
          const nombreGrupo = valor("product_group");
          const nombreSubgrupo = valor("subgroup");
          let subgrupo: string | null = null;
          if (nombreFamilia || nombreGrupo || nombreSubgrupo) {
            const familia = await catalogo("family", nombreFamilia || "Sin familia");
            const grupo = await catalogo("product_group", nombreGrupo || "Sin grupo", familia);
            subgrupo = await catalogo("subgroup", nombreSubgrupo || "Sin subgrupo", grupo);
          }
          const unidad = valor("base_unit") ? await catalogo("unit", valor("base_unit")) : null;
          const producto = await db.query("INSERT INTO product (name, commercial_code, subgroup_id, base_unit_id, size_text) VALUES ($1,$2,$3,$4,$5) RETURNING id", [valor("name"), valor("commercial_code") || null, subgrupo, unidad, valor("size_text") || null]);
          const id = String(producto.rows[0].id);
          if (unidad) await db.query("INSERT INTO product_presentation (product_id, unit_id, base_units_per_presentation) VALUES ($1, $2, 1)", [id, unidad]);
          return id;
        },
        async actualizarPrecio(productoId, tipo, precio) {
          await db.query("UPDATE product_price SET valid_to=now() WHERE product_id=$1 AND price_type_id=(SELECT id FROM price_type WHERE code=$2) AND currency='BOB' AND valid_from < now() AND (valid_to IS NULL OR valid_to > now())", [productoId, tipo]);
          await db.query("INSERT INTO product_price (product_id, price_type_id, currency, amount_per_base_unit, valid_from) SELECT $1, id, 'BOB', $2, now() FROM price_type WHERE code = $3", [productoId, precio, tipo]);
        },
        async registrarEntrada(usuario, productoId, datos) {
          const valor = (campo: string) => (datos[campo] ?? "").trim();
          const op = await db.query("INSERT INTO operation (operation_type, created_by, status) VALUES ('receipt', $1, 'confirmed') RETURNING id", [usuario]);
          const id = op.rows[0].id;
          await db.query("INSERT INTO receipt (operation_id, location_id, received_at, reference) VALUES ($1, $2, now(), $3)", [id, valor("location_id"), valor("reference") || null]);
          await db.query("INSERT INTO receipt_line (receipt_id, product_id, quantity_base, unit_cost_base) VALUES ($1,$2,$3,$4)", [id, productoId, valor("quantity_base"), valor("unit_cost_base")]);
          await db.query("INSERT INTO product_cost (product_id, currency, amount_per_base_unit, effective_at) VALUES ($1,'BOB',$2,now())", [productoId, valor("unit_cost_base")]);
          await db.query("INSERT INTO inventory_movement (operation_id, product_id, location_id, quantity_base) VALUES ($1,$2,$3,$4)", [id, productoId, valor("location_id"), valor("quantity_base")]);
        },
      };
      const resultado = await accion(tx); await db.query("COMMIT"); return resultado;
    } catch (error) { if (client) await client.query("ROLLBACK"); throw error; }
    finally { client?.release(); await pool.end(); }
  },
};
