import type { FacturaNueva, RepositorioFacturas } from "./dominio";
export function listarFacturas(repo: RepositorioFacturas) { return repo.listar(); }
export function obtenerAvisos(repo: RepositorioFacturas) { return repo.avisos(); }
export async function registrarFactura(repo: RepositorioFacturas, datos: FacturaNueva) {
  const numero = datos.numero.trim(), producto = datos.producto.trim(), fecha = datos.fecha;
  const fechaValida = !fecha.startsWith("0000-") && /^\d{4}-\d{2}-\d{2}$/.test(fecha) && !Number.isNaN(Date.parse(fecha)) && new Date(fecha).toISOString().slice(0, 10) === fecha;
  if (!numero || numero.length > 80 || !producto || producto.length > 200 || !fechaValida) return { ok: false, mensaje: "Revisa el número, producto y fecha de la factura." };
  await repo.registrar({ numero, producto, fecha, usuarioId: datos.usuarioId });
  return { ok: true, mensaje: "Factura registrada correctamente." };
}

export async function atenderAviso(repo: RepositorioFacturas, id: string) {
  if (!/^[1-9]\d{0,17}$/.test(id)) return { ok: false, mensaje: "Identificador inválido." };
  const actualizado = await repo.atender(id);
  return actualizado ? { ok: true, mensaje: "Aviso marcado como atendido." } : { ok: false, mensaje: "El aviso ya fue atendido o no está disponible." };
}
