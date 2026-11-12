import "server-only";
import type { Autorizado } from "@/app/api/_lib/http";
import { tienePermiso } from "@/app/api/_lib/permisos";
import { crearTraspasoCasoUso, confirmarTraspasoCasoUso } from "./casosUso";
import { repositorioTraspasoNeon } from "./repositorioNeon";
import type { LineaTraspaso } from "./dominio";

export async function crearTraspaso(acceso: Autorizado, origen: string, destino: string, pago: boolean, lineas: LineaTraspaso[]) {
  if (!tienePermiso(acceso.rol, "traspasos:operar")) return { ok: false, mensaje: "No tienes permiso para registrar traspasos." };
  return crearTraspasoCasoUso(acceso.perfilId, origen, destino, pago, lineas, repositorioTraspasoNeon);
}
export async function confirmarTraspaso(acceso: Autorizado, id: string) {
  if (!tienePermiso(acceso.rol, "traspasos:operar")) return { ok: false, mensaje: "No tienes permiso o el traspaso no es válido." };
  return confirmarTraspasoCasoUso(acceso.perfilId, id, repositorioTraspasoNeon);
}
