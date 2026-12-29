import "server-only";
import { roles, type Rol, type Permiso } from "@/lib/tipos/permisos";
const vendedor: readonly Permiso[] = [
  "panel:ver",
  "facturas:avisos",
  "facturas:crear",
  "productos:ver",
  "inventario:ver",
  "ventas:registrar",
  "caja:operar",
  "traspasos:operar",
  "anulaciones:solicitar",
];

export function esRol(valor: unknown): valor is Rol {
  return typeof valor === "string" && roles.some((rol) => rol === valor);
}

export function tienePermiso(rol: unknown, permiso: Permiso): boolean {
  if (!esRol(rol)) return false;
  if (rol === "owner") return true;
  if (rol === "admin") return permiso !== "usuarios:gestionar";
  return vendedor.includes(permiso);
}

const todos: Permiso[] = [
  "panel:ver",
  "productos:ver",
  "productos:gestionar",
  "costos:ver",
  "inventario:ver",
  "inventario:gestionar",
  "ingresos:gestionar",
  "ventas:registrar",
  "caja:operar",
  "caja:gestionar",
  "traspasos:operar",
  "operaciones:anular",
  "anulaciones:solicitar",
  "gastos:gestionar",
  "reportes:financieros",
  "facturas:gestionar",
  "facturas:crear",
  "facturas:avisos",
  "usuarios:crear",
  "usuarios:gestionar",
  "sistema:diagnostico",
];
export function permisosDeRol(rol: Rol): Permiso[] {
  return todos.filter((permiso) => tienePermiso(rol, permiso));
}
