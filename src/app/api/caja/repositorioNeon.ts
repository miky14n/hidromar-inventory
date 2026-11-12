import "server-only";
import { getPool } from "@/app/api/_lib/db";
import type { RepositorioCaja, TransaccionCaja } from "./dominio";
export const repositorioCajaNeon: RepositorioCaja = {
  async transaccion<T>(
    accion: (tx: TransaccionCaja) => Promise<T>,
  ): Promise<T> {
    const pool = getPool();
    let client;
    try {
      client = await pool.connect();
      await client.query("BEGIN");
      await client.query("SELECT pg_advisory_xact_lock(72134001)");
      const db = client;
      const tx: TransaccionCaja = {
        async tiendaActiva(tienda) {
          return (
            (
              await db.query(
                "SELECT id FROM location WHERE id=$1 AND active AND location_type='store'",
                [tienda],
              )
            ).rows.length > 0
          );
        },
        async abrirSesion(tienda, usuario, monto) {
          const registro = await db.query(
            "INSERT INTO cash_register(location_id,name) VALUES($1,'Caja de la tienda') ON CONFLICT(location_id) WHERE active DO UPDATE SET location_id=EXCLUDED.location_id RETURNING id",
            [tienda],
          );
          const sesion = await db.query(
            "INSERT INTO cash_session(cash_register_id,opened_by,opened_at,opening_amount,status) VALUES($1,$2,now(),$3,'open') ON CONFLICT(cash_register_id,opened_by) WHERE status='open' DO NOTHING RETURNING id",
            [registro.rows[0].id, usuario, monto],
          );
          return sesion.rows.length > 0;
        },
        async sesionAbiertaPropia(sesion, usuario) {
          return (
            (
              await db.query(
                "SELECT id FROM cash_session WHERE id=$1 AND opened_by=$2 AND status='open' FOR UPDATE",
                [sesion, usuario],
              )
            ).rows.length > 0
          );
        },
        async cerrarSesion(sesion, usuario, contado) {
          await db.query(
            "INSERT INTO cash_count(cash_session_id,payment_method,counted_amount) VALUES($1,'cash',$2)",
            [sesion, contado],
          );
          await db.query(
            "UPDATE cash_session SET status='closed',closed_by=$2,closed_at=now() WHERE id=$1",
            [sesion, usuario],
          );
          const r = await db.query(
            "SELECT ($2::numeric-(cs.opening_amount+COALESCE(SUM(cm.amount) FILTER (WHERE cm.payment_method='cash' AND cm.direction='in'),0)-COALESCE(SUM(cm.amount) FILTER (WHERE cm.payment_method='cash' AND cm.direction='out'),0)))::text AS diferencia FROM cash_session cs LEFT JOIN cash_movement cm ON cm.cash_session_id=cs.id WHERE cs.id=$1 GROUP BY cs.id",
            [sesion, contado],
          );
          return String(r.rows[0].diferencia);
        },
      };
      const resultado = await accion(tx);
      await db.query("COMMIT");
      return resultado;
    } catch (error) {
      if (client) await client.query("ROLLBACK");
      throw error;
    } finally {
      client?.release();
      await pool.end();
    }
  },
};
