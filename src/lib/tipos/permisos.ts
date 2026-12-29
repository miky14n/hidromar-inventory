export const roles = ["owner", "admin", "seller"] as const;
export type Rol = (typeof roles)[number];

export type Permiso =
  | "panel:ver" | "productos:ver" | "productos:gestionar" | "costos:ver"
  | "inventario:ver" | "inventario:gestionar" | "ingresos:gestionar"
  | "ventas:registrar" | "caja:operar" | "caja:gestionar"
  | "traspasos:operar" | "operaciones:anular" | "anulaciones:solicitar"
  | "gastos:gestionar" | "reportes:financieros" | "usuarios:crear" | "usuarios:gestionar"
  | "facturas:crear" | "facturas:gestionar" | "facturas:avisos" | "sistema:diagnostico";

