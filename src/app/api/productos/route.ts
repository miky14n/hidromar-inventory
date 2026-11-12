import { api } from "@/app/api/_lib/http";
import { obtenerProductos } from "@/app/api/inventario/consultas";
export async function GET(request: Request) {
  return api("productos:ver", request, async (a) => ({
    rol: a.rol,
    productos: await obtenerProductos(),
  }));
}
