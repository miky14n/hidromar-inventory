import "server-only";
import type { Autorizado } from "@/app/api/_lib/http";
import { tienePermiso } from "@/app/api/_lib/permisos";
import { abrirCajaCasoUso, cerrarCajaCasoUso } from "./casosUso";
import { repositorioCajaNeon } from "./repositorioNeon";

export async function abrirCaja(acceso: Autorizado, tienda: string, monto: string) {
  if (!tienePermiso(acceso.rol, "caja:operar")) return { ok: false, mensaje: "No tienes permiso para operar caja." };
  return abrirCajaCasoUso(acceso.perfilId, tienda, monto, repositorioCajaNeon);
}
export async function cerrarCaja(acceso: Autorizado, sesionId: string, contado: string) {
  if (!tienePermiso(acceso.rol, "caja:operar")) return { ok: false, mensaje: "No tienes permiso para operar caja." };
  return cerrarCajaCasoUso(acceso.perfilId, sesionId, contado, repositorioCajaNeon);
}
