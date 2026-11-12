import { api, leerObjeto, cadena } from "@/app/api/_lib/http";
import { abrirCaja } from "@/app/api/caja/operaciones";

/** Compatibilidad con clientes anteriores; los nuevos usan POST /api/caja/sesiones. */
export async function POST(request: Request) {
  return api("caja:operar", request, async (acceso) => {
    const datos = await leerObjeto(request);
    return abrirCaja(acceso, cadena(datos.tienda), cadena(datos.monto));
  });
}
