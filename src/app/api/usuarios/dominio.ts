import type { Rol } from "@/lib/tipos/permisos";
export type NuevoUsuario = { nombre: string; correo: string; rol: Rol; tiendaHabitualId?: string | null };
export type Resultado = { ok: boolean; mensaje: string };
export interface RepositorioUsuarios { listar(): Promise<unknown>; tiendas(): Promise<{id: string; nombre: string}[]>; crear(usuario: NuevoUsuario): Promise<Resultado>; actualizar(actorId: string, usuarioId: string, cambio: { rol?: Rol; activo?: boolean; tiendaHabitualId?: string | null }): Promise<Resultado> }
