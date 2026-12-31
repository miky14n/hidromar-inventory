import "server-only";
import { getPool } from "@/app/api/_lib/db";
import type { RepositorioAjusteInventario, RepositorioFicha, RepositorioPrecios } from "./dominio";

export const repositorioAjusteInventarioNeon: RepositorioAjusteInventario = {
  async ajustar(usuario, producto, ubicacion, variacion) {
    const pool = getPool();
    let client;
    try {
      client = await pool.connect();
      await client.query("BEGIN");
      await client.query("SELECT pg_advisory_xact_lock(72134001)");
      const { rows: [ficha] } = await client.query("SELECT active, base_unit_id FROM product WHERE id=$1 FOR UPDATE", [producto]);
      const { rows: [destino] } = await client.query("SELECT id FROM location WHERE id=$1 AND active AND location_type IN ('store','warehouse') FOR SHARE", [ubicacion]);
      const { rows: [stock] } = await client.query(
        `SELECT $3::numeric >= 0 OR COALESCE(sum(m.quantity_base),0) + $3::numeric >= 0 AS suficiente
         FROM inventory_movement m JOIN operation o ON o.id=m.operation_id
         WHERE m.product_id=$1 AND m.location_id=$2
           AND (o.status='confirmed' OR (o.operation_type='transfer' AND o.status='pending' AND m.quantity_base<0))`,
        [producto, ubicacion, variacion],
      );
      const error = !ficha?.active ? "producto" : !ficha.base_unit_id ? "unidad" : !destino ? "ubicacion" : !stock.suficiente ? "saldo" : null;
      if (error) {
        await client.query("ROLLBACK");
        return error;
      }
      await client.query(
        `WITH ajuste AS (
           INSERT INTO operation(operation_type,created_by,status) VALUES('inventory_adjustment',$1,'confirmed') RETURNING id
         )
         INSERT INTO inventory_movement(operation_id,product_id,location_id,quantity_base)
         SELECT id,$2,$3,$4 FROM ajuste`,
        [usuario, producto, ubicacion, variacion],
      );
      await client.query("COMMIT");
      return "guardado";
    } catch (error) {
      if (client) await client.query("ROLLBACK");
      throw error;
    } finally {
      client?.release();
      await pool.end();
    }
  },
};
export const repositorioPreciosNeon: RepositorioPrecios = {
  async actualizar(id, campos) {
    const pool = getPool(); let client;
    try {
      client = await pool.connect(); await client.query("BEGIN"); await client.query("SELECT pg_advisory_xact_lock(72134001)");
      if (!(await client.query("SELECT id FROM product WHERE id=$1 AND active", [id])).rows.length) throw new Error("Producto no disponible");
      for (const [tipo, precio] of campos) {
        if (!precio) continue;
        await client.query("UPDATE product_price SET valid_to=now() WHERE product_id=$1 AND price_type_id=(SELECT id FROM price_type WHERE code=$2) AND currency='BOB' AND valid_from < now() AND (valid_to IS NULL OR valid_to > now())", [id, tipo]);
        const inserted = await client.query("INSERT INTO product_price(product_id,price_type_id,currency,amount_per_base_unit,valid_from) SELECT $1,id,'BOB',$2,now() FROM price_type WHERE code=$3 RETURNING id", [id, precio, tipo]);
        if (!inserted.rows.length) throw new Error("Tipo de precio no configurado");
      }
      await client.query("COMMIT");
    } catch (error) { if (client) await client.query("ROLLBACK"); throw error; }
    finally { client?.release(); await pool.end(); }
  },
};

export const repositorioFichaNeon: RepositorioFicha = {
  async editar(id, ficha) {
    const pool = getPool();
    let client;
    try {
      client = await pool.connect();
      const db = client;
      await db.query("BEGIN");
      await db.query("SELECT pg_advisory_xact_lock(72134001)");
      const { rows: [actual] } = await db.query(
        "SELECT p.base_unit_id, u.name AS unidad FROM product p LEFT JOIN unit u ON u.id=p.base_unit_id WHERE p.id=$1 FOR UPDATE OF p", [id],
      );
      if (!actual) {
        await db.query("ROLLBACK");
        return "no-encontrado";
      }
      let unidad = actual.base_unit_id;
      if ((actual.unidad ?? "").toLowerCase() !== ficha.unidad.toLowerCase()) {
        const { rows: [uso] } = await db.query(
          `SELECT (EXISTS (SELECT FROM inventory_movement WHERE product_id=$1)
            OR EXISTS (SELECT FROM product_price WHERE product_id=$1)
            OR EXISTS (SELECT FROM product_cost WHERE product_id=$1)
            OR EXISTS (SELECT FROM product_presentation WHERE product_id=$1 AND active AND (unit_id<>$2 OR base_units_per_presentation<>1))) AS ocupado`,
          [id, unidad],
        );
        if (unidad !== null && uso.ocupado) {
          await db.query("ROLLBACK");
          return "unidad-en-uso";
        }
        unidad = null;
        if (ficha.unidad) {
          const { rows: [existente] } = await db.query("SELECT id FROM unit WHERE lower(name)=lower($1) ORDER BY id LIMIT 1", [ficha.unidad]);
          unidad = existente?.id ?? (await db.query("INSERT INTO unit(name,code) VALUES($1,gen_random_uuid()::text) RETURNING id", [ficha.unidad])).rows[0].id;
        }
        if (unidad !== actual.base_unit_id) {
          await db.query("UPDATE product_presentation SET active=false WHERE product_id=$1 AND unit_id=$2 AND base_units_per_presentation=1", [id, actual.base_unit_id]);
          if (unidad !== null) {
            const presentacion = await db.query("UPDATE product_presentation SET active=true WHERE product_id=$1 AND unit_id=$2 AND base_units_per_presentation=1 RETURNING id", [id, unidad]);
            if (!presentacion.rows.length) await db.query("INSERT INTO product_presentation(product_id,unit_id,base_units_per_presentation) VALUES($1,$2,1)", [id, unidad]);
          }
        }
      }
      let subgrupo = null;
      if (ficha.familia) {
        const { rows: [familia] } = await db.query("SELECT id FROM family WHERE lower(name)=lower($1) ORDER BY id LIMIT 1", [ficha.familia]);
        const familiaId = familia?.id ?? (await db.query("INSERT INTO family(name) VALUES($1) RETURNING id", [ficha.familia])).rows[0].id;
        const grupoNombre = ficha.grupo || "Sin grupo";
        const { rows: [grupo] } = await db.query("SELECT id FROM product_group WHERE family_id=$1 AND lower(name)=lower($2) ORDER BY id LIMIT 1", [familiaId, grupoNombre]);
        const grupoId = grupo?.id ?? (await db.query("INSERT INTO product_group(family_id,name) VALUES($1,$2) RETURNING id", [familiaId, grupoNombre])).rows[0].id;
        const subgrupoNombre = ficha.subgrupo || "Sin subgrupo";
        const { rows: [existente] } = await db.query("SELECT id FROM subgroup WHERE product_group_id=$1 AND lower(name)=lower($2) ORDER BY id LIMIT 1", [grupoId, subgrupoNombre]);
        subgrupo = existente?.id ?? (await db.query("INSERT INTO subgroup(product_group_id,name) VALUES($1,$2) RETURNING id", [grupoId, subgrupoNombre])).rows[0].id;
      }
      await db.query("UPDATE product SET name=$2, commercial_code=$3, brand=$4, model_series=$5, material=$6, size_text=$7, subgroup_id=$8, base_unit_id=$9 WHERE id=$1",
        [id, ficha.nombre, ficha.codigo || null, ficha.marca || null, ficha.modelo || null, ficha.material || null, ficha.medida || null, subgrupo, unidad]);
      const especificacion = [ficha.potencia, ficha.voltaje, ficha.fases, ficha.entrada, ficha.salida].map((valor) => valor || null);
      if (especificacion.some(Boolean)) {
        await db.query(`INSERT INTO pump_specification(product_id,power_hp,voltage,phases,inlet_size_text,outlet_size_text) VALUES($1,$2,$3,$4,$5,$6)
          ON CONFLICT (product_id) DO UPDATE SET power_hp=excluded.power_hp, voltage=excluded.voltage, phases=excluded.phases, inlet_size_text=excluded.inlet_size_text, outlet_size_text=excluded.outlet_size_text`, [id, ...especificacion]);
      } else {
        await db.query("DELETE FROM pump_specification WHERE product_id=$1", [id]);
      }
      await db.query("DELETE FROM product_characteristic WHERE product_id=$1", [id]);
      if (ficha.caracteristicas.length) {
        await db.query("INSERT INTO product_characteristic(product_id,characteristic,value_text) SELECT $1,nombre,valor FROM unnest($2::text[],$3::text[]) AS c(nombre,valor)",
          [id, ficha.caracteristicas.map(([nombre]) => nombre), ficha.caracteristicas.map(([, valor]) => valor)]);
      }
      await db.query("COMMIT");
      return "guardado";
    } catch (error) {
      if (client) await client.query("ROLLBACK");
      throw error;
    } finally {
      client?.release();
      await pool.end();
    }
  },
};
