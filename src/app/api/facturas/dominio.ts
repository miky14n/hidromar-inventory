export type FacturaNueva = { numero: string; producto: string; fecha: string; usuarioId: string };
export type Factura = { id: string; numero: string; producto: string; fecha: string; registrada: string; atendida: boolean };
export interface RepositorioFacturas { listar(): Promise<Factura[]>; avisos(): Promise<Factura[]>; registrar(factura: FacturaNueva): Promise<void>; atender(id: string): Promise<boolean> }
