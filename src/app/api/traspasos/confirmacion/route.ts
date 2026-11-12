import { api, leerObjeto, cadena } from "@/app/api/_lib/http";
import { confirmarTraspaso } from "@/app/api/traspasos/operaciones";

/** Compatibilidad con clientes anteriores. */
export async function POST(request: Request) {
  return api("traspasos:operar", request, async (acceso) => { const datos = await leerObjeto(request); return confirmarTraspaso(acceso, cadena(datos.id)); });
}
