import { api, leerObjeto, cadena } from "@/app/api/_lib/http";
import { cerrarCaja } from "@/app/api/caja/operaciones";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return api("caja:operar", request, async (acceso) => { const datos = await leerObjeto(request); return cerrarCaja(acceso, cadena((await params).id), cadena(datos.contado)); });
}
