import { api, cadena, leerObjeto } from "@/app/api/_lib/http";
import { crearUsuario, listarTiendas } from "./casosUso";
import { repositorioUsuarios } from "./repositorioNeon";
import type { Rol } from "@/lib/tipos/permisos";
export async function GET(request: Request) { return api("usuarios:crear", request, async a => ({ rol: a.rol, tiendas: await listarTiendas(repositorioUsuarios) })); }
export async function POST(request: Request) { return api("usuarios:crear", request, async () => { const d = await leerObjeto(request); return crearUsuario(repositorioUsuarios, { nombre: cadena(d.nombre), correo: cadena(d.correo), rol: cadena(d.rol) as Rol, tiendaHabitualId: d.tiendaHabitualId == null ? null : cadena(d.tiendaHabitualId) }); }); }
