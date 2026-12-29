export type DatosIngreso = Record<string, string>;
export type ResultadoIngreso = { ok: boolean; mensaje: string };
export interface TransaccionIngreso {
  existeUbicacion(nombre: string): Promise<boolean>;
  crearUbicacion(nombre: string, tipo: string): Promise<void>;
  ubicacionActiva(id: string): Promise<boolean>;
  productoActivo(id: string): Promise<boolean>;
  confirmarUnidad(productoId: string, unidad: string): Promise<boolean>;
  crearProducto(datos: DatosIngreso): Promise<string>;
  actualizarPrecio(productoId: string, tipo: "warehouse" | "public" | "wholesale", precio: string): Promise<void>;
  registrarEntrada(usuario: string, productoId: string, datos: DatosIngreso): Promise<void>;
}
export interface RepositorioIngresos { transaccion<T>(accion: (tx: TransaccionIngreso) => Promise<T>): Promise<T>; }
