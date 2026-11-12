import {
  api,
  leerObjeto,
  cadena,
  SolicitudInvalida,
} from "@/app/api/_lib/http";
import {
  obtenerInventario,
  obtenerPreciosAlmacen,
} from "@/app/api/inventario/consultas";
import { crearTraspaso } from "@/app/api/traspasos/operaciones";
export async function GET(request: Request) {
  return api("traspasos:operar", request, async (a) => {
    const [inventario, precios] = await Promise.all([
      obtenerInventario(),
      obtenerPreciosAlmacen(),
    ]);
    return { rol: a.rol, inventario, precios };
  });
}
export async function POST(request: Request) {
  return api("traspasos:operar", request, async (acceso) => {
    const d = await leerObjeto(request);
    if (
      typeof d.pago !== "boolean" ||
      !Array.isArray(d.lineas) ||
      d.lineas.length > 100
    )
      throw new SolicitudInvalida();
    const lineas = d.lineas.map((l: unknown) => {
      if (!l || typeof l !== "object" || Array.isArray(l))
        throw new SolicitudInvalida();
      const item = l as Record<string, unknown>;
      if (typeof item.cantidad !== "number") throw new SolicitudInvalida();
      return { productoId: cadena(item.productoId), cantidad: item.cantidad };
    });
    return crearTraspaso(
      acceso,
      cadena(d.origen),
      cadena(d.destino),
      d.pago,
      lineas,
    );
  });
}
