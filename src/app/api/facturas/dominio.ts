export type FacturaNueva = {
  numero: string;
  producto: string;
  fecha: string;
  usuarioId: string;
};
export type Factura = {
  id: string;
  numero: string;
  producto: string;
  fecha: string;
  registrada: string;
  atendida: boolean;
  fechaAtencion: string | null;
};
export interface RepositorioFacturas {
  listar(): Promise<Factura[]>;
  avisos(): Promise<Factura[]>;
  registrar(factura: FacturaNueva): Promise<void>;
  atender(
    id: string,
    usuarioId: string,
    fechaAtencion: string,
  ): Promise<boolean>;
}
