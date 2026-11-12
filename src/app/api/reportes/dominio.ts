export interface FiltrosReportes { desde: string | null; hasta: string | null; ubicacion: string | null; vendedor: string | null; paginaVentas: number; paginaInventario: number }
export interface RepositorioReportes { consultar(filtros: FiltrosReportes): Promise<unknown> }
