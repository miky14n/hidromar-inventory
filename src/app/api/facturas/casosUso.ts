import type { FacturaNueva, RepositorioFacturas } from "./dominio";
export function listarFacturas(repo: RepositorioFacturas) {
  return repo.listar();
}
export function obtenerAvisos(repo: RepositorioFacturas) {
  return repo.avisos();
}
export async function registrarFactura(
  repo: RepositorioFacturas,
  datos: FacturaNueva,
) {
  const numero = datos.numero.trim(),
    producto = datos.producto.trim(),
    fecha = datos.fecha;
  const fechaValida =
    !fecha.startsWith("0000-") &&
    /^\d{4}-\d{2}-\d{2}$/.test(fecha) &&
    !Number.isNaN(Date.parse(fecha)) &&
    new Date(fecha).toISOString().slice(0, 10) === fecha;
  if (
    !numero ||
    numero.length > 80 ||
    !producto ||
    producto.length > 200 ||
    !fechaValida
  )
    return {
      ok: false,
      mensaje: "Revisa el número, producto y fecha de la factura.",
    };
  await repo.registrar({ numero, producto, fecha, usuarioId: datos.usuarioId });
  return { ok: true, mensaje: "Factura registrada correctamente." };
}

export async function atenderAviso(
  repo: RepositorioFacturas,
  id: string,
  usuarioId: string,
  fechaAtencion: unknown,
) {
  if (!/^[1-9]\d{0,17}$/.test(id))
    return { ok: false, mensaje: "Identificador inválido." };
  if (
    typeof fechaAtencion !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(fechaAtencion)
  )
    return { ok: false, mensaje: "La fecha de atención no es válida." };
  const fechaActual = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/La_Paz",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  if (fechaAtencion !== fechaActual)
    return {
      ok: false,
      mensaje: "Revisa la fecha y hora del dispositivo e inténtalo nuevamente.",
    };
  const actualizado = await repo.atender(id, usuarioId, fechaAtencion);
  return actualizado
    ? { ok: true, mensaje: "Aviso marcado como atendido." }
    : { ok: false, mensaje: "El aviso ya fue atendido o no está disponible." };
}
