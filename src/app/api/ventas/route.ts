import { api, leerObjeto, cadena, SolicitudInvalida } from "@/app/api/_lib/http";
import { obtenerInventario, obtenerPreciosVenta } from "@/app/api/inventario/consultas";
import { obtenerTiendasConCaja } from "@/app/api/caja/consultas";
import { tienePermiso } from "@/app/api/_lib/permisos";
import { registrarVenta } from "@/app/api/ventas/operaciones";
import { obtenerTiendaHabitual } from "./casoUso";
import { repositorioVentaNeon } from "./repositorioNeon";
export async function GET(request: Request) { return api("ventas:registrar", request, async (a) => { const [inventario, precios, tiendasConCaja, tiendaHabitualId] = await Promise.all([obtenerInventario(),obtenerPreciosVenta(),obtenerTiendasConCaja(a.perfilId), obtenerTiendaHabitual(repositorioVentaNeon, a.perfilId, a.rol)]); return { rol:a.rol, inventario, precios:tienePermiso(a.rol,"productos:gestionar") ? precios : precios.filter(p => p.tipo === "public"), tiendasConCaja, tiendaHabitualId }; }); }
export async function POST(request: Request) { return api("ventas:registrar", request, async (acceso) => {
  const d = await leerObjeto(request);
  if (!Array.isArray(d.lineas) || d.lineas.length > 100) throw new SolicitudInvalida();
  const lineas = d.lineas.map((l: unknown) => { if (!l || typeof l !== "object" || Array.isArray(l)) throw new SolicitudInvalida(); const item = l as Record<string, unknown>; if (typeof item.cantidad !== "number" || (item.tipo !== "public" && item.tipo !== "wholesale")) throw new SolicitudInvalida(); return { productoId: cadena(item.productoId), cantidad: item.cantidad, tipo: item.tipo as "public" | "wholesale", precio: cadena(item.precio) }; });
  return registrarVenta(acceso, cadena(d.tienda), cadena(d.metodo), cadena(d.clave), lineas);
}); }
