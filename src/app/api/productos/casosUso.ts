import type { RepositorioPrecios, TipoPrecioVenta } from "./dominio";
export async function actualizarPreciosCasoUso(id: string, publico: string, mayorista: string, repo: RepositorioPrecios) {
  const campos: readonly (readonly [TipoPrecioVenta, string])[] = [["public", publico.trim()], ["wholesale", mayorista.trim()]];
  const formato = /^(?:0|[1-9]\d{0,13})(?:\.\d{1,4})?$/;
  if (!/^\d+$/.test(id) || !campos.some(([, v]) => v) || campos.some(([, v]) => v && !formato.test(v))) return { ok: false, mensaje: "Selecciona el producto e indica al menos un precio válido." };
  try { await repo.actualizar(id, campos); return { ok: true, mensaje: "Precios guardados correctamente." }; }
  catch { return { ok: false, mensaje: "No se pudieron guardar los precios." }; }
}
