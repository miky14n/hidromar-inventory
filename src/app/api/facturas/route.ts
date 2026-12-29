import { NextResponse } from "next/server";
import { verificarAcceso } from "@/app/api/_lib/autorizacion";
import { permisosDeRol, tienePermiso } from "@/app/api/_lib/permisos";
import { listarFacturas, registrarFactura } from "./casosUso";
import { repositorioFacturas } from "./repositorioNeon";
const headers = { "Cache-Control": "no-store" };
export async function GET() {
  try { const a=await verificarAcceso("facturas:crear"); if(a.estado!=="permitido") return NextResponse.json({ mensaje: "Acceso no autorizado." }, { status: a.estado==="sin-sesion" ? 401 : a.estado==="denegado" ? 403 : 503, headers }); return NextResponse.json({ facturas:tienePermiso(a.rol, "facturas:gestionar") ? await listarFacturas(repositorioFacturas) : [], permisos:permisosDeRol(a.rol) }, { headers }); }
  catch(error) { console.error("Error al consultar facturas",error instanceof Error ? error.message : "Error desconocido"); return NextResponse.json({mensaje:"No se pudieron cargar las facturas."},{status:500,headers}); }
}
export async function POST(request: Request) {
  try {
    const a=await verificarAcceso("facturas:crear"); if(a.estado!=="permitido") return NextResponse.json({mensaje:"Acceso no autorizado."},{status:a.estado==="sin-sesion"?401:a.estado==="denegado"?403:503,headers});
    const origin=request.headers.get("origin"),host=request.headers.get("host"); let origenValido=false; try { origenValido=!!origin && !!host && new URL(origin).host===host; } catch {} if(!origenValido) return NextResponse.json({mensaje:"Origen no autorizado."},{status:403,headers});
    let d: unknown; try { d=await request.json(); } catch { return NextResponse.json({mensaje:"Solicitud inválida."},{status:400,headers}); }
    if(!d || typeof d!=="object" || Array.isArray(d)) return NextResponse.json({mensaje:"Solicitud inválida."},{status:400,headers});
    const v=d as Record<string,unknown>; if(typeof v.numero!=="string" || typeof v.producto!=="string" || typeof v.fecha!=="string") return NextResponse.json({mensaje:"Solicitud inválida."},{status:400,headers});
    const resultado=await registrarFactura(repositorioFacturas,{numero:v.numero,producto:v.producto,fecha:v.fecha,usuarioId:a.perfilId}); return NextResponse.json(resultado,{status:resultado.ok?201:400,headers});
  } catch(error) { console.error("Error al registrar factura",error instanceof Error ? error.message : "Error desconocido"); return NextResponse.json({mensaje:"No se pudo registrar la factura."},{status:500,headers}); }
}
