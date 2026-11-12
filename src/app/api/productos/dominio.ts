export type TipoPrecioVenta = "public" | "wholesale";
export interface RepositorioPrecios { actualizar(productoId: string, precios: readonly (readonly [TipoPrecioVenta, string])[]): Promise<void>; }
