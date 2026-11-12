import "server-only";
import { tienePermiso } from "@/app/api/_lib/permisos";
import type { Autorizado } from "@/app/api/_lib/http";
import { actualizarPreciosCasoUso } from "./casosUso";
import { repositorioPreciosNeon } from "./repositorioNeon";
export async function actualizarPrecios(acceso: Autorizado, _: { ok: boolean; mensaje: string }, datos: FormData) {
  if (!tienePermiso(acceso.rol, "productos:gestionar")) return { ok: false, mensaje: "No tienes permiso para modificar precios." };
  return actualizarPreciosCasoUso(String(datos.get("producto_id") ?? ""), String(datos.get("public") ?? ""), String(datos.get("wholesale") ?? ""), repositorioPreciosNeon);
}
