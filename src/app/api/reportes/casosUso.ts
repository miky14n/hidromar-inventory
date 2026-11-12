import type { FiltrosReportes, RepositorioReportes } from "./dominio";
export function consultarReportes(repositorio: RepositorioReportes, filtros: FiltrosReportes) { return repositorio.consultar(filtros); }
