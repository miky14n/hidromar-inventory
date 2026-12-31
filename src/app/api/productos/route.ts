import { api, leerFormulario } from "@/app/api/_lib/http";
import { ajustarInventario, editarFicha } from "./operaciones";
import { getDb } from "@/app/api/_lib/db";
import { tienePermiso } from "@/app/api/_lib/permisos";

export async function PATCH(request: Request) {
  return api("productos:gestionar", request, async () => editarFicha(await leerFormulario(request)));
}
export async function POST(request: Request) {
  return api("inventario:gestionar", request, async (acceso) => ajustarInventario(acceso, await leerFormulario(request)));
}
export async function GET(request: Request) {
  return api("productos:ver", request, async (a) => {
    const params = new URL(request.url).searchParams;
    const texto = (key: string) => (params.get(key) ?? "").trim().slice(0, 100);
    const pagina = Math.max(1, Math.min(100000, Number.parseInt(texto("pagina"), 10) || 1));
    const busqueda = texto("busqueda"), grupo = texto("grupo"), subgrupo = texto("subgrupo"), marca = texto("marca");
    const estado = texto("estado"), pendiente = texto("pendiente"), orden = texto("orden");
    const costos = tienePermiso(a.rol, "costos:ver");
    const sql = getDb();
    const filas = await sql`
      WITH filtrados AS (
        SELECT p.id, p.name, p.commercial_code, p.active, p.brand, p.model_series, p.material, p.size_text,
          f.name AS familia, g.name AS grupo, s.name AS subgrupo, u.name AS unidad, ps.power_hp, ps.voltage,
          ps.phases, ps.inlet_size_text, ps.outlet_size_text,
          EXISTS (SELECT 1 FROM initial_inventory_row ir WHERE ir.product_id=p.id AND ir.status='pending') AS revision
        FROM product p LEFT JOIN subgroup s ON s.id=p.subgroup_id
        LEFT JOIN product_group g ON g.id=s.product_group_id LEFT JOIN unit u ON u.id=p.base_unit_id
        LEFT JOIN family f ON f.id=g.family_id
        LEFT JOIN pump_specification ps ON ps.product_id=p.id
        WHERE (${busqueda} = '' OR concat_ws(' ', p.name, p.commercial_code, p.brand, p.model_series, p.material, p.size_text, g.name, s.name, ps.power_hp::text, ps.voltage) ILIKE '%' || ${busqueda} || '%')
          AND (${grupo} = '' OR g.name ILIKE '%' || ${grupo} || '%')
          AND (${subgrupo} = '' OR s.name ILIKE '%' || ${subgrupo} || '%')
          AND (${marca} = '' OR p.brand ILIKE '%' || ${marca} || '%')
          AND (${estado} = '' OR (${estado} = 'activo' AND p.active) OR (${estado} = 'inactivo' AND NOT p.active))
          AND (${pendiente} = '' OR (${pendiente} = 'unidad' AND p.base_unit_id IS NULL) OR (${pendiente} = 'clasificacion' AND p.subgroup_id IS NULL) OR (${pendiente} = 'revision' AND EXISTS (SELECT 1 FROM initial_inventory_row ir WHERE ir.product_id=p.id AND ir.status='pending')))
      ), pagina AS (
        SELECT * FROM filtrados ORDER BY
          CASE WHEN ${orden} = 'codigo' THEN commercial_code WHEN ${orden} = 'marca' THEN brand ELSE name END ASC NULLS LAST, name, id
        LIMIT 12 OFFSET ${(pagina - 1) * 12}
      )
      SELECT (SELECT count(*)::int FROM filtrados) AS total,
        COALESCE((SELECT json_agg(json_build_object(
          'id', p.id::text, 'codigo', COALESCE(p.commercial_code, ''), 'nombre', p.name,
          'detalle', concat_ws(' · ', p.brand, p.model_series, p.material, p.size_text),
          'familia', COALESCE(p.familia, ''), 'grupo', COALESCE(p.grupo, ''), 'subgrupo', COALESCE(p.subgrupo, ''), 'unidad', COALESCE(p.unidad, ''),
          'marca', p.brand, 'modelo', p.model_series, 'material', p.material, 'medida', p.size_text,
          'potencia', p.power_hp::text, 'voltaje', p.voltage, 'activo', p.active, 'revision', p.revision,
          'fases', p.phases, 'entrada', p.inlet_size_text, 'salida', p.outlet_size_text,
          'precioPublico', (SELECT pp.amount_per_base_unit::text FROM product_price pp JOIN price_type pt ON pt.id=pp.price_type_id WHERE pp.product_id=p.id AND pt.code='public' AND pp.currency='BOB' AND pp.valid_from<=now() AND (pp.valid_to IS NULL OR pp.valid_to>now()) ORDER BY pp.valid_from DESC LIMIT 1),
          'precioMayorista', CASE WHEN ${costos} THEN (SELECT pp.amount_per_base_unit::text FROM product_price pp JOIN price_type pt ON pt.id=pp.price_type_id WHERE pp.product_id=p.id AND pt.code='wholesale' AND pp.currency='BOB' AND pp.valid_from<=now() AND (pp.valid_to IS NULL OR pp.valid_to>now()) ORDER BY pp.valid_from DESC LIMIT 1) END,
          'costo', CASE WHEN ${costos} THEN (SELECT pc.amount_per_base_unit::text FROM product_cost pc WHERE pc.product_id=p.id AND pc.currency='BOB' ORDER BY pc.effective_at DESC, pc.id DESC LIMIT 1) END,
          'saldos', (SELECT COALESCE(json_agg(json_build_object('ubicacion', x.ubicacion, 'cantidad', x.cantidad)), '[]'::json) FROM (SELECT l.name AS ubicacion, SUM(m.quantity_base)::text AS cantidad FROM (SELECT m.product_id, m.location_id, m.quantity_base FROM inventory_movement m JOIN operation o ON o.id=m.operation_id WHERE m.product_id=p.id AND (o.status='confirmed' OR (o.operation_type='transfer' AND o.status='pending' AND m.quantity_base<0)) UNION ALL SELECT product_id, location_id, quantity_base FROM initial_inventory_zero WHERE product_id=p.id) m JOIN location l ON l.id=m.location_id GROUP BY l.id, l.name ORDER BY l.name) x),
          'caracteristicas', (SELECT COALESCE(json_agg(json_build_object('nombre', pc.characteristic, 'valor', pc.value_text) ORDER BY pc.characteristic), '[]'::json) FROM product_characteristic pc WHERE pc.product_id=p.id)
        )) FROM pagina p), '[]'::json) AS productos`;
    const ubicacionesAjuste = tienePermiso(a.rol, "inventario:gestionar")
      ? await sql`SELECT id::text, name AS nombre FROM location WHERE active AND location_type IN ('store','warehouse') ORDER BY name,id`
      : [];
    return { rol: a.rol, pagina, total: Number(filas[0].total), productos: filas[0].productos, ubicacionesAjuste };
  });
}
