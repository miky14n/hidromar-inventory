import "server-only";
import { getDb } from "@/app/api/_lib/db";

import type { TiendaCaja, CierreCaja } from "@/lib/tipos/caja";

export async function obtenerTiendasConCaja(
  perfilId: string,
): Promise<string[]> {
  const sql = getDb();
  const filas =
    await sql`SELECT cr.location_id::text AS id FROM cash_register cr
    JOIN cash_session cs ON cs.cash_register_id=cr.id
    WHERE cr.active AND cs.status='open' AND cs.opened_by=${perfilId}`;
  return filas.map((fila) => String(fila.id));
}

export async function obtenerCajas(perfilId: string, verTodos: boolean) {
  const sql = getDb();
  const [tiendas, historial, movimientos] = await Promise.all([
    sql`SELECT l.id::text, l.name AS nombre, cs.id::text AS "sesionId", cs.opened_at AS apertura,
      cs.opening_amount::text AS "montoInicial", COALESCE(SUM(cm.amount) FILTER (WHERE cm.direction='in' AND cm.payment_method='cash'),0)::text AS ingresos,
      COALESCE(SUM(cm.amount) FILTER (WHERE cm.direction='out' AND cm.payment_method='cash'),0)::text AS salidas,
      count(cm.id)::int AS cantidad FROM location l
      LEFT JOIN cash_register cr ON cr.location_id=l.id AND cr.active
      LEFT JOIN cash_session cs ON cs.cash_register_id=cr.id AND cs.status='open' AND cs.opened_by=${perfilId}
      LEFT JOIN cash_movement cm ON cm.cash_session_id=cs.id
      WHERE l.active AND l.location_type='store' GROUP BY l.id, l.name, cs.id ORDER BY l.name, l.id`,
    sql`SELECT cs.id::text, l.name AS tienda, cs.opened_by::text AS responsable, cs.opened_at AS apertura, cs.closed_at AS cierre,
      cs.opening_amount::text AS inicial, COALESCE(m.ingresos,0)::text AS ingresos, COALESCE(m.salidas,0)::text AS salidas,
      cc.counted_amount::text AS contado
      FROM cash_session cs JOIN cash_register cr ON cr.id=cs.cash_register_id JOIN location l ON l.id=cr.location_id
      JOIN cash_count cc ON cc.cash_session_id=cs.id AND cc.payment_method='cash'
      LEFT JOIN LATERAL (SELECT SUM(amount) FILTER (WHERE direction='in' AND payment_method='cash') AS ingresos,
        SUM(amount) FILTER (WHERE direction='out' AND payment_method='cash') AS salidas FROM cash_movement WHERE cash_session_id=cs.id) m ON true
      WHERE cs.status='closed' AND (${verTodos} OR cs.opened_by=${perfilId}) ORDER BY cs.closed_at DESC LIMIT 50`,
    sql`SELECT cm.id::text, cm.cash_session_id::text AS sesion, cm.operation_id::text AS operacion, cm.amount::text AS monto, cm.direction AS direccion, cm.occurred_at AS fecha
      FROM cash_movement cm JOIN cash_session cs ON cs.id=cm.cash_session_id
      WHERE cs.status='open' AND cs.opened_by=${perfilId} AND cm.payment_method='cash'
      ORDER BY cm.occurred_at DESC, cm.id DESC`,
  ]);
  return {
    tiendas: tiendas.map((t) => ({
      id: String(t.id),
      nombre: String(t.nombre),
      sesionId: t.sesionId === null ? null : String(t.sesionId),
      apertura: t.apertura === null ? null : new Date(t.apertura).toISOString(),
      montoInicial: t.montoInicial === null ? null : String(t.montoInicial),
      ingresos: String(t.ingresos),
      salidas: String(t.salidas),
      cantidad: Number(t.cantidad),
      movimientos: movimientos
        .filter((m) => String(m.sesion) === String(t.sesionId))
        .map((m) => ({
          id: String(m.id),
          operacion: String(m.operacion),
          monto: String(m.monto),
          direccion: String(m.direccion),
          fecha: new Date(m.fecha).toISOString(),
        })),
    })) as TiendaCaja[],
    historial: historial.map((h) => ({
      id: String(h.id),
      tienda: String(h.tienda),
      responsable: String(h.responsable),
      apertura: new Date(h.apertura).toISOString(),
      cierre: new Date(h.cierre).toISOString(),
      inicial: String(h.inicial),
      ingresos: String(h.ingresos),
      salidas: String(h.salidas),
      contado: String(h.contado),
    })) as CierreCaja[],
  };
}
