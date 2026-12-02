import type { Rol, Permiso } from "@/lib/tipos/permisos";
import type { Inventario, Producto, Traspaso, Ubicacion } from "@/lib/tipos/inventario";
import type { TiendaCaja, CierreCaja } from "@/lib/tipos/caja";
export type DatosInventario = { rol: Rol; permisos: Permiso[]; inventario: Inventario };
export type DatosPanel = { rol: Rol; permisos: Permiso[]; resumen: { productos: number; activos: number; ubicaciones: number; sinStock: number } };
export type DatosIngresos = { rol: Rol; permisos: Permiso[]; productos: Producto[]; ubicaciones: Ubicacion[]; codigoSugerido: string | null };
export type DatosProductos = { rol: Rol; permisos: Permiso[]; productos: Producto[] };
export type DatosTraspasos = DatosInventario & { precios: Record<string, number> };
export type DatosHistorial = { rol: Rol; permisos: Permiso[]; registros: Traspaso[] };
export type DatosVentas = DatosInventario & { precios: { productoId: string; tipo: string; precio: number }[]; tiendasConCaja: string[]; tiendaHabitualId: string | null };
export type DatosCaja = { rol: Rol; permisos: Permiso[]; tiendas: TiendaCaja[]; historial: CierreCaja[] };

export type DatosHistorialVentas = { permisos: Permiso[]; pagina: number; hayMas: boolean; ventas: { id: string; fecha: string; tienda: string; vendedor: string; estado: string; total: string; pagos: { metodo: string; monto: string }[]; productos: { nombre: string; codigo: string; cantidad: string; precio: string; subtotal: string }[] }[] };
