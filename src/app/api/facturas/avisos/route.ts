import { NextResponse } from "next/server";
import { verificarAcceso } from "@/app/api/_lib/autorizacion";
import { obtenerAvisos } from "../casosUso";
import { repositorioFacturas } from "../repositorioNeon";
export async function GET() {
  const headers={"Cache-Control":"no-store"};
  try { const a=await verificarAcceso("facturas:avisos"); if(a.estado!=="permitido") return NextResponse.json({mensaje:"Acceso no autorizado."},{status:a.estado==="sin-sesion"?401:a.estado==="denegado"?403:503,headers}); return NextResponse.json({facturas:await obtenerAvisos(repositorioFacturas)},{headers}); }
  catch(error) { console.error("Error al consultar avisos",error instanceof Error ? error.message : "Error desconocido"); return NextResponse.json({mensaje:"No se pudieron cargar los avisos."},{status:500,headers}); }
}
