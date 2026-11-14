import type { Permiso } from "./permisos";
export type Factura = { id: string; numero: string; producto: string; fecha: string; registrada: string; atendida: boolean };
export type DatosFacturas = { facturas: Factura[]; permisos: Permiso[] };
