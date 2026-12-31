export type TipoPrecioVenta = "public" | "wholesale";
export interface RepositorioPrecios { actualizar(productoId: string, precios: readonly (readonly [TipoPrecioVenta, string])[]): Promise<void>; }

export const camposFicha = ["nombre", "codigo", "marca", "modelo", "material", "medida", "familia", "grupo", "subgrupo", "unidad", "potencia", "voltaje", "fases", "entrada", "salida"] as const;
export type FichaProducto = Record<(typeof camposFicha)[number], string> & {
  caracteristicas: [string, string][];
};
export interface RepositorioFicha {
  editar(id: string, ficha: FichaProducto): Promise<"guardado" | "no-encontrado" | "unidad-en-uso">;
}

export interface RepositorioAjusteInventario {
  ajustar(usuarioId: string, productoId: string, ubicacionId: string, variacion: string): Promise<"guardado" | "producto" | "unidad" | "ubicacion" | "saldo">;
}
