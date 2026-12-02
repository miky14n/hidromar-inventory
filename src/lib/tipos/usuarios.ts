import type { Permiso, Rol } from "./permisos";
export type Usuario = { id: string; nombre: string; correo: string; rol: Rol; activo: boolean; tiendaHabitualId: string | null };
export type DatosUsuarios = { permisos: Permiso[]; tiendas: { id: string; nombre: string }[] };
export type ListaUsuarios = { usuarios: Usuario[]; perfilId: string };
