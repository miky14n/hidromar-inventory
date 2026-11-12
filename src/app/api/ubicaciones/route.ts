import { api, leerFormulario } from "@/app/api/_lib/http";
import { registrarUbicacion } from "@/app/api/ingresos/operaciones";
export async function POST(request: Request) { return api("ingresos:gestionar", request, async (acceso) => registrarUbicacion(acceso, {ok:false,mensaje:""}, await leerFormulario(request))); }
