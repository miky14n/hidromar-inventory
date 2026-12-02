import { api } from "@/app/api/_lib/http";
import { obtenerResumen } from "@/app/api/inventario/consultas";
export async function GET(request: Request) {
  const soloPermisos = new URL(request.url).searchParams.get("soloPermisos") === "1";
  return api("panel:ver", request, async (a) => {
    if (soloPermisos) return { rol: a.rol };
    return {
      rol: a.rol,
      resumen: await obtenerResumen(),
    };
  });
}
