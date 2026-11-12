import "server-only";
import { getPool } from "@/app/api/_lib/db";
import type { RepositorioTraspaso, TransaccionTraspaso } from "./dominio";
export const repositorioTraspasoNeon: RepositorioTraspaso = {
  async transaccion<T>(accion: (tx: TransaccionTraspaso) => Promise<T>): Promise<T> {
    const pool = getPool(); let client;
    try {
      client = await pool.connect(); await client.query("BEGIN"); await client.query("SELECT pg_advisory_xact_lock(72134001)");
      const db = client;
      const tx: TransaccionTraspaso = {
        async ubicacionesValidas(origen, destino, pago) { const r = await db.query("SELECT id::text, location_type FROM location WHERE id = ANY($1::bigint[]) AND active", [[origen, destino]]); return r.rows.length === 2 && (!pago || r.rows.every((l) => l.location_type === "store")); },
        async crear(usuario, origen, destino, pago) { const op = await db.query("INSERT INTO operation (operation_type, created_by, status) VALUES ('transfer', $1, 'pending') RETURNING id::text", [usuario]); const id = String(op.rows[0].id); await db.query("INSERT INTO transfer (operation_id, origin_location_id, destination_location_id, payment_required) VALUES ($1,$2,$3,$4)", [id, origen, destino, pago]); return id; },
        async obtenerPrecio(producto) { const r = await db.query("SELECT pr.id::text AS presentacion, pp.amount_per_base_unit::text AS precio FROM product p JOIN product_presentation pr ON pr.product_id=p.id AND pr.unit_id=p.base_unit_id AND pr.base_units_per_presentation=1 AND pr.active JOIN product_price pp ON pp.product_id=p.id AND pp.currency='BOB' AND pp.valid_from<=now() AND (pp.valid_to IS NULL OR pp.valid_to>now()) JOIN price_type pt ON pt.id=pp.price_type_id AND pt.code='warehouse' WHERE p.id=$1 AND p.active ORDER BY pr.id LIMIT 1", [producto]); return r.rows[0] ? { presentacion: String(r.rows[0].presentacion), precio: String(r.rows[0].precio) } : null; },
        async existencia(producto, ubicacion) { const r = await db.query("SELECT COALESCE(SUM(m.quantity_base),0)::text AS cantidad FROM inventory_movement m JOIN operation o ON o.id=m.operation_id WHERE m.product_id=$1 AND m.location_id=$2 AND (o.status='confirmed' OR (o.operation_type='transfer' AND o.status='pending' AND m.quantity_base<0))", [producto, ubicacion]); return Number(r.rows[0].cantidad); },
        async registrarSalida(traspaso, presentacion, producto, origen, cantidad, precio) { await db.query("INSERT INTO transfer_line (transfer_id,presentation_id,quantity,units_per_presentation_snapshot,unit_price_base_snapshot) VALUES ($1,$2,$3,1,$4)", [traspaso, presentacion, cantidad, precio]); await db.query("INSERT INTO inventory_movement (operation_id,product_id,location_id,quantity_base) VALUES ($1,$2,$3,-$4::numeric)", [traspaso, producto, origen, cantidad]); },
        async destinoPendiente(traspaso) { const r = await db.query("SELECT o.status, t.destination_location_id::text AS destino FROM operation o JOIN transfer t ON t.operation_id=o.id WHERE o.id=$1 FOR UPDATE OF o, t", [traspaso]); return r.rows[0]?.status === "pending" ? String(r.rows[0].destino) : null; },
        async registrarRecepcion(traspaso, destino, usuario) { await db.query("INSERT INTO inventory_movement (operation_id, product_id, location_id, quantity_base) SELECT $1, pp.product_id, $2, tl.quantity * tl.units_per_presentation_snapshot FROM transfer_line tl JOIN product_presentation pp ON pp.id=tl.presentation_id WHERE tl.transfer_id=$1", [traspaso, destino]); await db.query("UPDATE transfer SET confirmed_by=$2, confirmed_at=now() WHERE operation_id=$1", [traspaso, usuario]); await db.query("UPDATE operation SET status='confirmed' WHERE id=$1", [traspaso]); },
      };
      const resultado = await accion(tx); await db.query("COMMIT"); return resultado;
    } catch (error) { if (client) await client.query("ROLLBACK"); throw error; }
    finally { client?.release(); await pool.end(); }
  },
};
