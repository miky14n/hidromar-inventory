export type LineaTraspaso = { productoId: string; cantidad: number };
export type ResultadoTraspaso = { ok: boolean; mensaje: string };
export interface TransaccionTraspaso {
  ubicacionesValidas(origen: string, destino: string, pago: boolean): Promise<boolean>;
  crear(usuario: string, origen: string, destino: string, pago: boolean): Promise<string>;
  obtenerPrecio(producto: string): Promise<{ presentacion: string; precio: string } | null>;
  existencia(producto: string, ubicacion: string): Promise<number>;
  registrarSalida(traspaso: string, presentacion: string, producto: string, origen: string, cantidad: number, precio: string): Promise<void>;
  destinoPendiente(traspaso: string): Promise<string | null>;
  registrarRecepcion(traspaso: string, destino: string, usuario: string): Promise<void>;
}
export interface RepositorioTraspaso { transaccion<T>(accion: (tx: TransaccionTraspaso) => Promise<T>): Promise<T>; }
