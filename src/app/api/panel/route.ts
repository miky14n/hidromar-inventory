import { api } from "@/app/api/_lib/http";
import { obtenerResumen } from "@/app/api/inventario/consultas";
export async function GET(request: Request) {
  return api("panel:ver", request, async (a) => ({
    rol: a.rol,
    resumen: await obtenerResumen(),
  }));
}
