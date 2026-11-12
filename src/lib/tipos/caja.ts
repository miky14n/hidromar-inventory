export type TiendaCaja = { id: string; nombre: string; sesionId: string | null; apertura: string | null; montoInicial: string | null; ingresos: string; salidas: string; cantidad: number; movimientos: { id: string; operacion: string; monto: string; direccion: string; fecha: string }[] };
export type CierreCaja = { id: string; tienda: string; responsable: string; apertura: string; cierre: string; inicial: string; ingresos: string; salidas: string; contado: string };

