import { api, leerObjeto, cadena } from "@/app/api/_lib/http";
import { cerrarCaja } from "@/app/api/caja/operaciones";

/** Compatibilidad con clientes anteriores. */
export async function POST(request: Request) {
  return api("caja:operar", request, async (acceso) => { const datos = await leerObjeto(request); return cerrarCaja(acceso, cadena(datos.sesionId), cadena(datos.contado)); });
}
