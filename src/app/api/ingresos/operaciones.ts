import "server-only";
import { tienePermiso } from "@/app/api/_lib/permisos";
import type { Autorizado } from "@/app/api/_lib/http";
import { registrarIngresoCasoUso, registrarUbicacionCasoUso } from "./casosUso";
import { repositorioIngresosNeon } from "./repositorioNeon";
export type EstadoIngreso = { mensaje: string; ok: boolean };
export async function registrarUbicacion(acceso: Autorizado, _: EstadoIngreso, datos: FormData) {
  if (!tienePermiso(acceso.rol, "ingresos:gestionar")) return { ok: false, mensaje: "No tienes permiso para crear ubicaciones." };
  return registrarUbicacionCasoUso(String(datos.get("nombre") ?? ""), String(datos.get("tipo") ?? ""), repositorioIngresosNeon);
}
export async function registrarIngreso(acceso: Autorizado, _: EstadoIngreso, datos: FormData) {
  if (!tienePermiso(acceso.rol, "ingresos:gestionar")) return { ok: false, mensaje: "No tienes permiso para registrar ingresos." };
  const campos = ["mode", "quantity_base", "unit_cost_base", "warehouse_price", "public_price", "wholesale_price", "location_id", "name", "commercial_code", "family", "product_group", "subgroup", "base_unit", "product_id", "size_text", "reference"];
  const entrada = Object.fromEntries(campos.map((campo) => [campo, String(datos.get(campo) ?? "")]));
  return registrarIngresoCasoUso(acceso.perfilId, entrada, repositorioIngresosNeon);
}
