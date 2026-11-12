import type { RepositorioCaja, ResultadoCaja } from "./dominio";
const montoValido = /^(?:0|[1-9]\d{0,15})(?:\.\d{1,2})?$/;

export async function abrirCajaCasoUso(
  usuario: string,
  tienda: string,
  monto: string,
  repo: RepositorioCaja,
): Promise<ResultadoCaja> {
  if (!/^\d+$/.test(tienda) || !montoValido.test(monto))
    return {
      ok: false,
      mensaje: "Indica una tienda y un monto inicial válido.",
    };
  try {
    return await repo.transaccion(async (tx) => {
      if (!(await tx.tiendaActiva(tienda)))
        throw new Error("Tienda no disponible");
      if (!(await tx.abrirSesion(tienda, usuario, monto)))
        throw new Error("Ya existe una sesión abierta");
      return { ok: true, mensaje: "Caja abierta correctamente." };
    });
  } catch {
    return {
      ok: false,
      mensaje:
        "No se pudo abrir la caja. Comprueba si ya tienes una sesión abierta.",
    };
  }
}

export async function cerrarCajaCasoUso(
  usuario: string,
  sesion: string,
  contado: string,
  repo: RepositorioCaja,
): Promise<ResultadoCaja> {
  if (!/^\d+$/.test(sesion) || !montoValido.test(contado))
    return { ok: false, mensaje: "Indica un monto contado válido." };
  try {
    return await repo.transaccion(async (tx) => {
      if (!(await tx.sesionAbiertaPropia(sesion, usuario)))
        throw new Error("Sesión no disponible");
      const diferencia = await tx.cerrarSesion(sesion, usuario, contado);
      return {
        ok: true,
        mensaje: `Caja cerrada. Diferencia: Bs ${diferencia}.`,
      };
    });
  } catch {
    return {
      ok: false,
      mensaje:
        "No se pudo cerrar la caja. Comprueba que siga abierta y te pertenezca.",
    };
  }
}
