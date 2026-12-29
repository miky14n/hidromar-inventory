import { api, cadena, leerObjeto, SolicitudInvalida } from "@/app/api/_lib/http";
import { cambiarRol, cambiarEstado, cambiarTienda } from "../casosUso";
import { repositorioUsuarios } from "../repositorioNeon";
export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return api("usuarios:gestionar", request, async a => {
    const d = await leerObjeto(request); const id = (await params).id;
    if (Object.keys(d).length !== 1) throw new SolicitudInvalida();
    if ("rol" in d) return cambiarRol(repositorioUsuarios, a.perfilId, id, cadena(d.rol));
    if ("activo" in d && typeof d.activo === "boolean") return cambiarEstado(repositorioUsuarios, a.perfilId, id, d.activo);
    if ("tiendaHabitualId" in d) return cambiarTienda(repositorioUsuarios, a.perfilId, id, d.tiendaHabitualId);
    throw new SolicitudInvalida();
  });
}
