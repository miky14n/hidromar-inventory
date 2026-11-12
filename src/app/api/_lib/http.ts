import { NextResponse } from "next/server";
import "server-only";
import { verificarAcceso, type Acceso } from "@/app/api/_lib/autorizacion";
import { permisosDeRol } from "@/app/api/_lib/permisos";
import type { Permiso } from "@/lib/tipos/permisos";

export type Autorizado = Extract<Acceso, { estado: "permitido" }>;
export class SolicitudInvalida extends Error {}
export async function leerObjeto(
  request: Request,
): Promise<Record<string, unknown>> {
  let valor: unknown;
  try {
    valor = await request.json();
  } catch {
    throw new SolicitudInvalida("JSON inválido");
  }
  if (!valor || typeof valor !== "object" || Array.isArray(valor))
    throw new SolicitudInvalida("Se requiere un objeto JSON");
  return valor as Record<string, unknown>;
}
export async function leerFormulario(request: Request): Promise<FormData> {
  try {
    return await request.formData();
  } catch {
    throw new SolicitudInvalida("Formulario inválido");
  }
}
export function cadena(valor: unknown): string {
  if (typeof valor !== "string")
    throw new SolicitudInvalida("Se requiere texto");
  return valor;
}
export async function api(
  permiso: Permiso,
  request: Request,
  operacion: (acceso: Autorizado) => Promise<unknown>,
): Promise<NextResponse> {
  if (!["GET", "HEAD"].includes(request.method)) {
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");
    try {
      if (!origin || !host || new URL(origin).host !== host)
        return NextResponse.json(
          { mensaje: "Origen no autorizado" },
          { status: 403 },
        );
    } catch {
      return NextResponse.json(
        { mensaje: "Origen no autorizado" },
        { status: 403 },
      );
    }
  }
  try {
    const acceso = await verificarAcceso(permiso);
    if (acceso.estado !== "permitido")
      return NextResponse.json(
        {
          mensaje:
            acceso.estado === "no-disponible"
              ? "Servicio no disponible"
              : "No autorizado",
        },
        {
          status:
            acceso.estado === "sin-sesion"
              ? 401
              : acceso.estado === "denegado"
                ? 403
                : 503,
          headers: { "Cache-Control": "no-store" },
        },
      );
    const resultado = await operacion(acceso);
    const fallido =
      !!resultado &&
      typeof resultado === "object" &&
      "ok" in resultado &&
      resultado.ok === false;
    const cuerpo =
      request.method === "GET" &&
      resultado &&
      typeof resultado === "object" &&
      !Array.isArray(resultado) &&
      "rol" in resultado
        ? { ...resultado, permisos: permisosDeRol(acceso.rol) }
        : resultado;
    return NextResponse.json(cuerpo, {
      status: fallido ? 400 : 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    if (error instanceof SolicitudInvalida)
      return NextResponse.json(
        { mensaje: "Los datos de la solicitud no son válidos." },
        { status: 400, headers: { "Cache-Control": "no-store" } },
      );
    console.error(
      "Error de API",
      error instanceof Error ? error.message : "Error desconocido",
    );
    return NextResponse.json(
      { mensaje: "No se pudo procesar la solicitud." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
