import "server-only";
import type { Autorizado } from "@/app/api/_lib/http";
import { tienePermiso } from "@/app/api/_lib/permisos";
import { registrarVentaCasoUso } from "./casoUso";
import { repositorioVentaNeon } from "./repositorioNeon";
import type { LineaVenta, ResultadoVenta } from "./dominio";

export async function registrarVenta(acceso: Autorizado, tienda: string, metodo: string, clave: string, lineas: LineaVenta[]): Promise<ResultadoVenta> {
  if (!tienePermiso(acceso.rol, "ventas:registrar")) return { ok: false, mensaje: "No tienes permiso para registrar ventas." };
  return registrarVentaCasoUso(acceso, { tienda, metodo, clave, lineas }, repositorioVentaNeon);
}
