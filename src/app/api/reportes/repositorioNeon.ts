import "server-only";
import { getDb } from "@/app/api/_lib/db";
import type { RepositorioReportes } from "./dominio";

export const repositorioReportes: RepositorioReportes = {
  async consultar(f) {
    const sql = getDb();
    const [ubicaciones, resumen, ventas, inventario, porUbicacion, porPago] = await Promise.all([
      sql`SELECT id::text AS id, name AS nombre FROM location WHERE active ORDER BY name, id`,
      sql`SELECT count(*)::int AS cantidad, COALESCE(sum(t.total),0)::text AS total FROM sale s JOIN operation o ON o.id=s.operation_id LEFT JOIN app_user au ON au.id=o.created_by LEFT JOIN neon_auth."user" nu ON nu.id::text=au.neon_auth_user_id
        JOIN LATERAL (SELECT round(COALESCE(sum(quantity*units_per_presentation_snapshot*unit_price_base_snapshot-discount_amount),0),2) AS total FROM sale_line WHERE sale_id=s.operation_id) t ON true
        WHERE o.status='confirmed' AND (${f.desde}::date IS NULL OR s.sold_at >= (${f.desde}::date::timestamp AT TIME ZONE 'America/La_Paz'))
        AND (${f.hasta}::date IS NULL OR s.sold_at < ((${f.hasta}::date + 1)::timestamp AT TIME ZONE 'America/La_Paz'))
        AND (${f.ubicacion}::text IS NULL OR s.location_id::text=${f.ubicacion}) AND (${f.vendedor}::text IS NULL OR position(lower(${f.vendedor}::text) IN lower(COALESCE(nu.name, ''))) > 0)`,
      sql`SELECT s.operation_id::text AS id, s.sold_at::text AS fecha, l.name AS ubicacion, COALESCE(NULLIF(nu.name, ''), 'Usuario #' || o.created_by::text) AS vendedor,
        t.total::text AS total, COALESCE(p.metodos, 'Sin pago confirmado') AS metodos
        FROM sale s JOIN operation o ON o.id=s.operation_id JOIN location l ON l.id=s.location_id LEFT JOIN app_user au ON au.id=o.created_by LEFT JOIN neon_auth."user" nu ON nu.id::text=au.neon_auth_user_id
        JOIN LATERAL (SELECT round(COALESCE(sum(quantity*units_per_presentation_snapshot*unit_price_base_snapshot-discount_amount),0),2) AS total FROM sale_line WHERE sale_id=s.operation_id) t ON true
        LEFT JOIN LATERAL (SELECT string_agg(DISTINCT CASE payment_method WHEN 'cash' THEN 'Efectivo' WHEN 'qr' THEN 'QR' ELSE payment_method END, ', ') AS metodos FROM sale_payment WHERE sale_id=s.operation_id AND status='confirmed') p ON true
        WHERE o.status='confirmed' AND (${f.desde}::date IS NULL OR s.sold_at >= (${f.desde}::date::timestamp AT TIME ZONE 'America/La_Paz'))
        AND (${f.hasta}::date IS NULL OR s.sold_at < ((${f.hasta}::date + 1)::timestamp AT TIME ZONE 'America/La_Paz'))
        AND (${f.ubicacion}::text IS NULL OR s.location_id::text=${f.ubicacion}) AND (${f.vendedor}::text IS NULL OR position(lower(${f.vendedor}::text) IN lower(COALESCE(nu.name, ''))) > 0)
        ORDER BY s.sold_at DESC, s.operation_id DESC LIMIT 50 OFFSET ${(f.paginaVentas-1)*50}`,
      sql`SELECT p.id::text AS id, COALESCE(p.commercial_code,'') AS codigo, p.name AS producto, l.id::text AS "ubicacionId", l.name AS ubicacion,
        sum(m.quantity_base)::text AS cantidad, COALESCE(u.name, 'unidad pendiente') AS unidad, count(*) OVER()::int AS filas
        FROM (SELECT m.product_id, m.location_id, m.quantity_base FROM inventory_movement m JOIN operation o ON o.id=m.operation_id
          WHERE o.status='confirmed' OR (o.operation_type='transfer' AND o.status='pending' AND m.quantity_base<0)
          UNION ALL SELECT product_id, location_id, quantity_base FROM initial_inventory_zero) m
        JOIN product p ON p.id=m.product_id JOIN location l ON l.id=m.location_id LEFT JOIN unit u ON u.id=p.base_unit_id
        WHERE (${f.ubicacion}::text IS NULL OR m.location_id::text=${f.ubicacion})
        GROUP BY p.id,p.commercial_code,p.name,l.id,l.name,u.name ORDER BY p.name,p.id,l.name,l.id LIMIT 50 OFFSET ${(f.paginaInventario-1)*50}`,
      sql`SELECT l.name AS nombre, sum(t.total)::text AS total FROM sale s JOIN operation o ON o.id=s.operation_id JOIN location l ON l.id=s.location_id
        LEFT JOIN app_user au ON au.id=o.created_by LEFT JOIN neon_auth."user" nu ON nu.id::text=au.neon_auth_user_id
        JOIN LATERAL (SELECT round(COALESCE(sum(quantity*units_per_presentation_snapshot*unit_price_base_snapshot-discount_amount),0),2) AS total FROM sale_line WHERE sale_id=s.operation_id) t ON true
        WHERE o.status='confirmed' AND (${f.desde}::date IS NULL OR s.sold_at >= (${f.desde}::date::timestamp AT TIME ZONE 'America/La_Paz'))
        AND (${f.hasta}::date IS NULL OR s.sold_at < ((${f.hasta}::date + 1)::timestamp AT TIME ZONE 'America/La_Paz'))
        AND (${f.ubicacion}::text IS NULL OR s.location_id::text=${f.ubicacion}) AND (${f.vendedor}::text IS NULL OR position(lower(${f.vendedor}::text) IN lower(COALESCE(nu.name, ''))) > 0)
        GROUP BY l.id,l.name ORDER BY sum(t.total) DESC,l.name LIMIT 10`,
      sql`SELECT CASE sp.payment_method WHEN 'cash' THEN 'Efectivo' WHEN 'qr' THEN 'QR' ELSE sp.payment_method END AS nombre, sum(sp.amount)::text AS total
        FROM sale_payment sp JOIN sale s ON s.operation_id=sp.sale_id JOIN operation o ON o.id=s.operation_id
        LEFT JOIN app_user au ON au.id=o.created_by LEFT JOIN neon_auth."user" nu ON nu.id::text=au.neon_auth_user_id
        WHERE o.status='confirmed' AND sp.status='confirmed' AND (${f.desde}::date IS NULL OR s.sold_at >= (${f.desde}::date::timestamp AT TIME ZONE 'America/La_Paz'))
        AND (${f.hasta}::date IS NULL OR s.sold_at < ((${f.hasta}::date + 1)::timestamp AT TIME ZONE 'America/La_Paz'))
        AND (${f.ubicacion}::text IS NULL OR s.location_id::text=${f.ubicacion}) AND (${f.vendedor}::text IS NULL OR position(lower(${f.vendedor}::text) IN lower(COALESCE(nu.name, ''))) > 0)
        GROUP BY sp.payment_method ORDER BY sum(sp.amount) DESC LIMIT 10`,
    ]);
    return { ubicaciones, resumen: resumen[0], ventas, inventario, porUbicacion, porPago, paginaVentas: f.paginaVentas, paginaInventario: f.paginaInventario };
  },
};

