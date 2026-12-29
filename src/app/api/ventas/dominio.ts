import type { Rol } from "@/lib/tipos/permisos";

export type Actor = { rol: Rol; perfilId: string };
export type LineaVenta = { productoId: string; cantidad: number; tipo: "public" | "wholesale"; precio: string };
export type SolicitudVenta = { tienda: string; metodo: string; clave: string; lineas: LineaVenta[] };
export type ResultadoVenta = { ok: boolean; mensaje: string };
export interface TransaccionVenta {
  ventaExistente(clave: string): Promise<string | null>;
  tiendaActiva(id: string): Promise<boolean>;
  cajaAbierta(tienda: string, usuario: string): Promise<string | null>;
  crearVenta(tienda: string, usuario: string, clave: string): Promise<string>;
  obtenerPrecio(producto: string, tipo: LineaVenta["tipo"]): Promise<{ presentacion: string; precio: string } | null>;
  preciosIguales(actual: string, esperado: string): Promise<boolean>;
  obtenerExistencia(producto: string, tienda: string): Promise<number>;
  guardarLinea(venta: string, presentacion: string, producto: string, tienda: string, cantidad: number, precio: string): Promise<void>;
  calcularTotal(venta: string): Promise<string>;
  guardarCobro(venta: string, caja: string, metodo: string, total: string): Promise<void>;
}
export interface RepositorioVenta {
  tiendaHabitual(perfilId: string): Promise<string | null>;
  transaccion<T>(operacion: (tx: TransaccionVenta) => Promise<T>): Promise<T>;
}

export type RegistroHistorialVenta = {
  id: string; fecha: string; tienda: string; vendedor: string; estado: string; total: string;
  pagos: { metodo: string; monto: string }[];
  productos: { nombre: string; codigo: string; cantidad: string; precio: string; subtotal: string }[];
};
export interface RepositorioHistorialVentas { listar(pagina: number): Promise<{ ventas: RegistroHistorialVenta[]; hayMas: boolean }> }
