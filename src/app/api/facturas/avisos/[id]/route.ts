import { NextResponse } from "next/server";
import { verificarAcceso } from "@/app/api/_lib/autorizacion";
import { atenderAviso } from "../../casosUso";
import { repositorioFacturas } from "../../repositorioNeon";
export async function POST(request: Request, {params}: {params: Promise<{id: string}>}) {
  const headers={"Cache-Control":"no-store"};
  try {
    const a=await verificarAcceso("facturas:avisos");
    if(a.estado!=="permitido") return NextResponse.json({mensaje:"Acceso no autorizado."},{status:a.estado==="sin-sesion"?401:a.estado==="denegado"?403:503,headers});
    const origin=request.headers.get("origin"),host=request.headers.get("host"); let valido=false;
    try { valido=!!origin && !!host && new URL(origin).host===host; } catch {}
    if(!valido) return NextResponse.json({mensaje:"Origen no autorizado."},{status:403,headers});
    let datos: { fechaAtencion?: unknown };
    try { datos = await request.json(); } catch { return NextResponse.json({mensaje:"La fecha de atención no es válida."},{status:400,headers}); }
    const resultado=await atenderAviso(repositorioFacturas,(await params).id,a.perfilId,datos?.fechaAtencion);
    return NextResponse.json(resultado,{status:resultado.ok?200:400,headers});
  } catch(error) { console.error("Error al atender aviso",error instanceof Error?error.message:"Error desconocido"); return NextResponse.json({mensaje:"No se pudo actualizar el aviso."},{status:500,headers}); }
}
