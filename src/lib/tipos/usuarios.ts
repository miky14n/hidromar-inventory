import type { Permiso, Rol } from "./permisos";
export type Usuario = { id: string; nombre: string; correo: string; rol: Rol; activo: boolean };
export type DatosUsuarios = { permisos: Permiso[] };
export type ListaUsuarios = { usuarios: Usuario[]; perfilId: string };
