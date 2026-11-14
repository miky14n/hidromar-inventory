import { NextResponse } from "next/server";
import { verificarAcceso } from "@/app/api/_lib/autorizacion";
import { permisosDeRol } from "@/app/api/_lib/permisos";
import { consultarHistorialVentas } from "../casoUso";
import { repositorioHistorialVentasNeon } from "../repositorioNeon";

export async function GET(request: Request) {
  const headers = { "Cache-Control": "no-store" };
  try {
    const acceso = await verificarAcceso("ventas:registrar");
    if (acceso.estado !== "permitido") {
      const status = acceso.estado === "sin-sesion" ? 401 : acceso.estado === "denegado" ? 403 : 503;
      return NextResponse.json({ mensaje: "No se pudo autorizar el acceso." }, { status, headers });
    }
    const valor = new URL(request.url).searchParams.get("pagina") ?? "1";
    if (!/^[1-9]\d{0,4}$/.test(valor)) return NextResponse.json({ mensaje: "Página inválida." }, { status: 400, headers });
    const pagina = Number(valor);
    const resultado = await consultarHistorialVentas(repositorioHistorialVentasNeon, pagina);
    if (!resultado.ok) return NextResponse.json({ mensaje: resultado.mensaje }, { status: 400, headers });
    return NextResponse.json({ ventas: resultado.ventas, hayMas: resultado.hayMas, pagina, permisos: permisosDeRol(acceso.rol) }, { headers });
  } catch (error) {
    console.error("Error al consultar el historial de ventas", error instanceof Error ? error.message : "Error desconocido");
    return NextResponse.json({ mensaje: "No se pudo consultar el historial." }, { status: 500, headers });
  }
}
