import { verificarAcceso } from "@/app/api/_lib/autorizacion";
import { getDb } from "@/app/api/_lib/db";
import { connection, NextResponse } from "next/server";

export async function GET() {
  await connection();
  const acceso = await verificarAcceso("sistema:diagnostico");
  if (acceso.estado !== "permitido") return NextResponse.json({ error: "No autorizado" }, { status: acceso.estado === "sin-sesion" ? 401 : acceso.estado === "no-disponible" ? 503 : 403 });
  try {
    const sql = getDb();
    await sql`SELECT 1`;
    return NextResponse.json({ estado: "conectado" });
  } catch {
    return NextResponse.json({ error: "No se pudo conectar a la base de datos" }, { status: 503 });
  }
}
