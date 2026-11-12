import { api } from "@/app/api/_lib/http";
import { obtenerInventario } from "@/app/api/inventario/consultas";
export async function GET(request: Request) {
  return api("inventario:ver", request, async (a) => ({
    rol: a.rol,
    inventario: await obtenerInventario(),
  }));
}
