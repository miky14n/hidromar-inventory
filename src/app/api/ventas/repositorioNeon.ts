import "server-only";
import { getDb, getPool } from "@/app/api/_lib/db";
import type { RepositorioVenta, TransaccionVenta } from "./dominio";

export const repositorioVentaNeon: RepositorioVenta = {
  async tiendaHabitual(perfilId) {
    const sql = getDb();
    const filas = await sql`SELECT l.id::text AS id FROM app_user a JOIN location l ON l.id=a.preferred_store_id WHERE a.id=${perfilId}::bigint AND a.role='seller' AND a.active AND l.active AND l.location_type='store'`;
    return filas[0]?.id as string | undefined ?? null;
  },
  async transaccion<T>(operacion: (tx: TransaccionVenta) => Promise<T>): Promise<T> {
    const pool = getPool();
    let client;
    try {
      client = await pool.connect();
      await client.query("BEGIN");
      await client.query("SELECT pg_advisory_xact_lock(72134001)");
      const db = client;
      const tx: TransaccionVenta = {
        async ventaExistente(clave) { const r = await db.query("SELECT operation_id::text AS id FROM sale WHERE request_key=$1", [clave]); return r.rows[0]?.id ?? null; },
        async tiendaActiva(id) { return (await db.query("SELECT id FROM location WHERE id=$1 AND active AND location_type='store'", [id])).rows.length > 0; },
        async cajaAbierta(tienda, usuario) { const r = await db.query("SELECT cs.id::text AS id FROM cash_session cs JOIN cash_register cr ON cr.id=cs.cash_register_id WHERE cr.location_id=$1 AND cr.active AND cs.opened_by=$2 AND cs.status='open' FOR UPDATE OF cs", [tienda, usuario]); return r.rows[0]?.id ?? null; },
        async crearVenta(tienda, usuario, clave) {
          const op = await db.query("INSERT INTO operation (operation_type,created_by,status) VALUES ('sale',$1,'confirmed') RETURNING id::text", [usuario]);
          const id = op.rows[0].id as string;
          await db.query("INSERT INTO sale(operation_id,location_id,sold_at,request_key) VALUES($1,$2,now(),$3)", [id, tienda, clave]);
          return id;
        },
        async obtenerPrecio(producto, tipo) {
          const r = await db.query("SELECT pr.id::text AS presentacion, pp.amount_per_base_unit::text AS precio FROM product p JOIN product_presentation pr ON pr.product_id=p.id AND pr.unit_id=p.base_unit_id AND pr.base_units_per_presentation=1 AND pr.active JOIN product_price pp ON pp.product_id=p.id AND pp.currency='BOB' AND pp.valid_from<=now() AND (pp.valid_to IS NULL OR pp.valid_to>now()) JOIN price_type pt ON pt.id=pp.price_type_id AND pt.code=$2 WHERE p.id=$1 AND p.active ORDER BY pr.id LIMIT 1", [producto, tipo]);
          return r.rows[0] ? { presentacion: String(r.rows[0].presentacion), precio: String(r.rows[0].precio) } : null;
        },
        async preciosIguales(actual, esperado) { return (await db.query("SELECT $1::numeric = $2::numeric AS igual", [actual, esperado])).rows[0].igual === true; },
        async obtenerExistencia(producto, tienda) { const r = await db.query("SELECT COALESCE(SUM(m.quantity_base),0)::text AS cantidad FROM inventory_movement m JOIN operation o ON o.id=m.operation_id WHERE m.product_id=$1 AND m.location_id=$2 AND (o.status='confirmed' OR (o.operation_type='transfer' AND o.status='pending' AND m.quantity_base<0))", [producto, tienda]); return Number(r.rows[0].cantidad); },
        async guardarLinea(venta, presentacion, producto, tienda, cantidad, precio) {
          await db.query("INSERT INTO sale_line(sale_id,presentation_id,quantity,units_per_presentation_snapshot,unit_price_base_snapshot) VALUES($1,$2,$3,1,$4)", [venta, presentacion, cantidad, precio]);
          await db.query("INSERT INTO inventory_movement(operation_id,product_id,location_id,quantity_base) VALUES($1,$2,$3,-$4::numeric)", [venta, producto, tienda, cantidad]);
        },
        async calcularTotal(venta) { const r = await db.query("SELECT round(sum(quantity*units_per_presentation_snapshot*unit_price_base_snapshot-discount_amount),2)::text AS total FROM sale_line WHERE sale_id=$1", [venta]); return String(r.rows[0].total); },
        async guardarCobro(venta, caja, metodo, total) {
          await db.query("INSERT INTO sale_payment(sale_id,operation_id,payment_method,amount,status) VALUES($1,$1,$2,$3,'confirmed')", [venta, metodo, total]);
          await db.query("INSERT INTO cash_movement(cash_session_id,operation_id,payment_method,direction,amount) VALUES($1,$2,'cash','in',$3)", [caja, venta, total]);
        },
      };
      const resultado = await operacion(tx);
      await db.query("COMMIT");
      return resultado;
    } catch (error) { if (client) await client.query("ROLLBACK"); throw error; }
    finally { client?.release(); await pool.end(); }
  },
};

export const repositorioHistorialVentasNeon: import("./dominio").RepositorioHistorialVentas = {
  async listar(pagina) {
    const sql = getDb();
    const filas = await sql`SELECT s.operation_id::text AS id, s.sold_at::text AS fecha,
      l.name AS tienda, COALESCE(NULLIF(nu.name, ''), 'Usuario #' || o.created_by::text) AS vendedor,
      o.status AS estado, COALESCE(det.total, 0)::text AS total,
      COALESCE(det.productos, '[]'::jsonb) AS productos, COALESCE(pag.pagos, '[]'::jsonb) AS pagos
      FROM sale s JOIN operation o ON o.id=s.operation_id JOIN location l ON l.id=s.location_id
      LEFT JOIN app_user au ON au.id=o.created_by LEFT JOIN neon_auth."user" nu ON nu.id::text=au.neon_auth_user_id
      LEFT JOIN LATERAL (
        SELECT round(COALESCE(sum(sl.quantity * sl.units_per_presentation_snapshot * sl.unit_price_base_snapshot - sl.discount_amount), 0), 2) AS total,
          jsonb_agg(jsonb_build_object('nombre', p.name, 'codigo', COALESCE(p.commercial_code, ''),
            'cantidad', (sl.quantity * sl.units_per_presentation_snapshot)::text,
            'precio', sl.unit_price_base_snapshot::text,
            'subtotal', round(sl.quantity * sl.units_per_presentation_snapshot * sl.unit_price_base_snapshot - sl.discount_amount, 2)::text) ORDER BY sl.id) AS productos
        FROM sale_line sl JOIN product_presentation pr ON pr.id=sl.presentation_id JOIN product p ON p.id=pr.product_id
        WHERE sl.sale_id=s.operation_id
      ) det ON true
      LEFT JOIN LATERAL (
        SELECT jsonb_agg(jsonb_build_object('metodo', sp.payment_method, 'monto', sp.amount::text) ORDER BY sp.id) AS pagos
        FROM sale_payment sp WHERE sp.sale_id=s.operation_id AND sp.status='confirmed'
      ) pag ON true
      ORDER BY s.sold_at DESC, s.operation_id DESC LIMIT 51 OFFSET ${(pagina - 1) * 50}`;
    return { ventas: filas.slice(0, 50) as import("./dominio").RegistroHistorialVenta[], hayMas: filas.length > 50 };
  },
};
