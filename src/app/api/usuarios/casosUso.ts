import type { NuevoUsuario, RepositorioUsuarios, Resultado } from "./dominio";
export function listarUsuarios(repositorio: RepositorioUsuarios) { return repositorio.listar(); }
export function crearUsuario(repositorio: RepositorioUsuarios, usuario: NuevoUsuario): Promise<Resultado> {
  const nombre = usuario.nombre.trim(), correo = usuario.correo.trim().toLowerCase();
  if (nombre.length < 2 || nombre.length > 100 || correo.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) || !["owner", "admin", "seller"].includes(usuario.rol)) return Promise.resolve({ ok: false, mensaje: "Revisa el nombre, el correo y el rol seleccionado." });
  return repositorio.crear({ nombre, correo, rol: usuario.rol });
}

export function cambiarRol(repositorio: RepositorioUsuarios, actorId: string, usuarioId: string, rol: string): Promise<Resultado> {
  if (!/^[1-9]\d{0,17}$/.test(usuarioId) || !["owner", "admin", "seller"].includes(rol)) return Promise.resolve({ ok: false, mensaje: "Usuario o rol inválido." });
  if (usuarioId === actorId) return Promise.resolve({ ok: false, mensaje: "No puedes cambiar tu propio rol." });
  return repositorio.actualizar(actorId, usuarioId, { rol: rol as NuevoUsuario["rol"] });
}

export function cambiarEstado(repositorio: RepositorioUsuarios, actorId: string, usuarioId: string, activo: boolean): Promise<Resultado> {
  if (!/^[1-9]\d{0,17}$/.test(usuarioId)) return Promise.resolve({ ok: false, mensaje: "Usuario inválido." });
  if (usuarioId === actorId) return Promise.resolve({ ok: false, mensaje: "No puedes desactivar tu propia cuenta." });
  return repositorio.actualizar(actorId, usuarioId, { activo });
}
