export interface TransaccionCaja {
  tiendaActiva(tienda: string): Promise<boolean>;
  abrirSesion(tienda: string, usuario: string, monto: string): Promise<boolean>;
  sesionAbiertaPropia(sesion: string, usuario: string): Promise<boolean>;
  cerrarSesion(
    sesion: string,
    usuario: string,
    contado: string,
  ): Promise<string>;
}
export interface RepositorioCaja {
  transaccion<T>(accion: (tx: TransaccionCaja) => Promise<T>): Promise<T>;
}
export type ResultadoCaja = { ok: boolean; mensaje: string };
