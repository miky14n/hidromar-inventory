import "server-only";
import { getDb } from "@/app/api/_lib/db";

import type { Producto, Ubicacion, Existencia } from "@/lib/tipos/inventario";

export async function obtenerProductos(): Promise<Producto[]> {
  const sql = getDb();
  const productos =
    await sql`SELECT p.id::text, COALESCE(p.commercial_code, '') AS codigo, p.name AS nombre,
      concat_ws(' · ', NULLIF(p.brand, ''), NULLIF(p.model_series, ''), NULLIF(p.material, ''), NULLIF(p.size_text, ''), CASE WHEN ps.power_hp IS NOT NULL THEN ps.power_hp::text || ' HP' END) AS detalle,
      COALESCE(f.name, '') AS familia, COALESCE(g.name, '') AS grupo, COALESCE(s.name, '') AS subgrupo,
      COALESCE(p.brand, '') AS marca, COALESCE(p.model_series, '') AS modelo, COALESCE(p.material, '') AS material,
      COALESCE(p.size_text, '') AS medida, COALESCE(ps.power_hp::text, '') AS potencia,
      COALESCE(u.name, '') AS unidad, p.active AS activo
      FROM product p LEFT JOIN subgroup s ON s.id = p.subgroup_id LEFT JOIN product_group g ON g.id = s.product_group_id
      LEFT JOIN family f ON f.id = g.family_id LEFT JOIN unit u ON u.id = p.base_unit_id
      LEFT JOIN pump_specification ps ON ps.product_id = p.id ORDER BY p.name, p.id`;
  return productos as Producto[];
}

export async function obtenerUbicaciones(): Promise<Ubicacion[]> {
  const sql = getDb();
  return (await sql`SELECT id::text, name AS nombre, location_type AS tipo FROM location WHERE active ORDER BY name, id`) as Ubicacion[];
}

export async function obtenerExistencias(): Promise<Existencia[]> {
  const sql = getDb();
  const saldos =
    await sql`SELECT m.product_id::text AS "productoId", m.location_id::text AS "ubicacionId", SUM(m.quantity_base)::text AS cantidad
      FROM (
        SELECT m.product_id, m.location_id, m.quantity_base FROM inventory_movement m JOIN operation o ON o.id = m.operation_id
        WHERE o.status = 'confirmed' OR (o.operation_type = 'transfer' AND o.status = 'pending' AND m.quantity_base < 0)
        UNION ALL SELECT product_id, location_id, quantity_base FROM initial_inventory_zero
      ) m GROUP BY m.product_id, m.location_id`;
  return saldos.map((row) => ({
    productoId: String(row.productoId),
    ubicacionId: String(row.ubicacionId),
    cantidad: Number(row.cantidad),
  }));
}

export async function obtenerInventario() {
  const [productos, ubicaciones, existencias] = await Promise.all([
    obtenerProductos(),
    obtenerUbicaciones(),
    obtenerExistencias(),
  ]);
  return { productos, ubicaciones, existencias };
}

export async function obtenerResumen() {
  const sql = getDb();
  const filas = await sql`SELECT
    (SELECT count(*)::int FROM product) AS productos,
    (SELECT count(*)::int FROM product WHERE active) AS activos,
    (SELECT count(*)::int FROM location WHERE active) AS ubicaciones,
    (SELECT count(*)::int FROM product p WHERE p.base_unit_id IS NOT NULL AND COALESCE((
      SELECT SUM(m.quantity_base) FROM inventory_movement m JOIN operation o ON o.id=m.operation_id
      WHERE m.product_id=p.id AND (o.status='confirmed' OR (o.operation_type='transfer' AND o.status='pending' AND m.quantity_base<0))
    ),0) <= 0) AS "sinStock"`;
  return {
    productos: Number(filas[0].productos),
    activos: Number(filas[0].activos),
    ubicaciones: Number(filas[0].ubicaciones),
    sinStock: Number(filas[0].sinStock),
  };
}

export async function obtenerHistorialTraspasos() {
  const sql = getDb();
  const filas =
    await sql`SELECT o.id::text AS id, o.created_at, o.status, a.name AS origen, b.name AS destino,
    t.payment_required AS pago, p.name AS nombre, COALESCE(p.commercial_code, '') AS codigo,
    COALESCE(p.size_text, '') AS detalle, l.quantity::text AS cantidad, l.unit_price_base_snapshot::text AS precio,
    l.units_per_presentation_snapshot::text AS factor
    FROM transfer t JOIN operation o ON o.id = t.operation_id
    JOIN location a ON a.id = t.origin_location_id JOIN location b ON b.id = t.destination_location_id
    JOIN transfer_line l ON l.transfer_id = t.operation_id JOIN product_presentation pr ON pr.id = l.presentation_id
    JOIN product p ON p.id = pr.product_id ORDER BY o.created_at DESC, o.id DESC, l.id`;
  const registros = new Map<
    string,
    {
      id: string;
      fecha: string;
      origen: string;
      destino: string;
      estado: string;
      pago: boolean;
      lineas: {
        nombre: string;
        codigo: string;
        detalle: string;
        cantidad: number;
        precio: number;
      }[];
    }
  >();
  for (const f of filas) {
    const id = String(f.id);
    if (!registros.has(id))
      registros.set(id, {
        id,
        fecha: new Date(f.created_at).toLocaleDateString("es-BO"),
        origen: f.origen,
        destino: f.destino,
        estado:
          f.status === "confirmed"
            ? "confirmado"
            : f.status === "pending"
              ? "pendiente"
              : String(f.status),
        pago: f.pago,
        lineas: [],
      });
    registros.get(id)!.lineas.push({
      nombre: f.nombre,
      codigo: f.codigo,
      detalle: f.detalle,
      cantidad: Number(f.cantidad) * Number(f.factor),
      precio: Number(f.precio),
    });
  }
  return Array.from(registros.values());
}

export async function obtenerPreciosAlmacen() {
  const sql = getDb();
  const filas =
    await sql`SELECT p.product_id::text AS id, p.amount_per_base_unit::text AS precio
    FROM product_price p JOIN price_type t ON t.id = p.price_type_id
    WHERE t.code = 'warehouse' AND p.currency = 'BOB' AND p.valid_from <= now()
      AND (p.valid_to IS NULL OR p.valid_to > now())`;
  return Object.fromEntries(
    filas.map((fila) => [String(fila.id), Number(fila.precio)]),
  ) as Record<string, number>;
}

export async function obtenerPreciosVenta() {
  const sql = getDb();
  const filas =
    await sql`SELECT p.product_id::text AS id, t.code AS tipo, p.amount_per_base_unit::text AS precio
    FROM product_price p JOIN price_type t ON t.id=p.price_type_id
    WHERE t.code IN ('public','wholesale') AND p.currency='BOB' AND p.valid_from<=now()
      AND (p.valid_to IS NULL OR p.valid_to>now())`;
  return filas.map((fila) => ({
    productoId: String(fila.id),
    tipo: String(fila.tipo),
    precio: Number(fila.precio),
  }));
}
