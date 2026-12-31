import "server-only";
import { tienePermiso } from "@/app/api/_lib/permisos";
import type { Autorizado } from "@/app/api/_lib/http";
import { actualizarPreciosCasoUso, editarFichaCasoUso } from "./casosUso";
import { camposFicha, type FichaProducto } from "./dominio";
import { repositorioFichaNeon, repositorioPreciosNeon } from "./repositorioNeon";
export async function actualizarPrecios(acceso: Autorizado, _: { ok: boolean; mensaje: string }, datos: FormData) {
  if (!tienePermiso(acceso.rol, "productos:gestionar")) return { ok: false, mensaje: "No tienes permiso para modificar precios." };
  return actualizarPreciosCasoUso(String(datos.get("producto_id") ?? ""), String(datos.get("public") ?? ""), String(datos.get("wholesale") ?? ""), repositorioPreciosNeon);
}

export async function editarFicha(datos: FormData) {
  const ficha = Object.fromEntries(camposFicha.map((campo) => [campo, String(datos.get(campo) ?? "").trim()])) as Pick<FichaProducto, (typeof camposFicha)[number]>;
  const nombres = datos.getAll("caracteristica_nombre");
  const valores = datos.getAll("caracteristica_valor");
  if (nombres.length !== valores.length) return { ok: false, mensaje: "Características inválidas." };
  const caracteristicas = nombres.map((nombre, i): [string, string] => [String(nombre).trim(), String(valores[i]).trim()]).filter(([nombre, valor]) => nombre || valor);
  return editarFichaCasoUso(String(datos.get("producto_id") ?? ""), { ...ficha, caracteristicas }, repositorioFichaNeon);
}
