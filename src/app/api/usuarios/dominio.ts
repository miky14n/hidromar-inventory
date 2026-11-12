import type { Rol } from "@/lib/tipos/permisos";
export type NuevoUsuario = { nombre: string; correo: string; rol: Rol };
export type Resultado = { ok: boolean; mensaje: string };
export interface RepositorioUsuarios { listar(): Promise<unknown>; crear(usuario: NuevoUsuario): Promise<Resultado>; actualizar(actorId: string, usuarioId: string, cambio: { rol?: Rol; activo?: boolean }): Promise<Resultado> }
