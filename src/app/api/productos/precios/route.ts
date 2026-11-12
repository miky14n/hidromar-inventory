import { api, leerFormulario } from "@/app/api/_lib/http";
import { actualizarPrecios } from "@/app/api/productos/operaciones";
export async function PATCH(request: Request) { return api("productos:gestionar", request, async (acceso) => actualizarPrecios(acceso, {ok:false,mensaje:""}, await leerFormulario(request))); }
