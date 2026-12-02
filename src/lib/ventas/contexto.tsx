"use client";
import { createContext, useContext, useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { Producto, Ubicacion, Existencia } from "@/lib/tipos/inventario";
import type { PrecioVenta, LineaVenta } from "@/components/SelectorProducto";
import { registrarVenta } from "@/lib/api/ventas";

type Datos = { puedePrecioMayorista: boolean; productos: Producto[]; ubicaciones: Ubicacion[]; existencias: Existencia[]; precios: PrecioVenta[]; tiendasConCaja: string[]; tiendaHabitualId: string | null };
function useEstadoVenta(datos: Datos) {
  const router = useRouter();
  const [tienda, setTienda] = useState(datos.ubicaciones.some(u => u.id === datos.tiendaHabitualId && u.tipo === "store") ? datos.tiendaHabitualId! : "");
  const [tipo, setTipo] = useState<"public" | "wholesale">("public");
  const [lineas, setLineas] = useState<LineaVenta[]>([]);
  const [clave, setClave] = useState("");
  const [aviso, setAviso] = useState("");
  const [pendiente, iniciarTransicion] = useTransition();
  const [confirmando, setConfirmando] = useState(false);
  const [metodo, setMetodo] = useState<"cash" | "qr">("cash");
  const tiendas = datos.ubicaciones.filter((u) => u.tipo === "store");
  const cajaAbierta = datos.tiendasConCaja.includes(tienda);
  const total = lineas.reduce((s, l) => s + l.cantidad * Number(l.precio), 0);
  function guardar() {
    const solicitud = clave || crypto.randomUUID(); setClave(solicitud);
    iniciarTransicion(async () => { const resultado = await registrarVenta(tienda, "cash", solicitud, lineas); setAviso(resultado.mensaje); if (resultado.ok) { setLineas([]); setConfirmando(false); setClave(""); router.refresh(); } });
  }
  return { ...datos, tienda, setTienda, tipo, setTipo, lineas, setLineas, setClave, aviso, setAviso, pendiente, confirmando, setConfirmando, metodo, setMetodo, tiendas, cajaAbierta, total, guardar };
}
type Estado = ReturnType<typeof useEstadoVenta>;
const Contexto = createContext<Estado | null>(null);
export function useVenta() { const estado = useContext(Contexto); if (!estado) throw new Error("Falta el contexto de venta"); return estado; }
export default function ContextoVenta({ children, ...datos }: Datos & { children: ReactNode }) {
  const estado = useEstadoVenta(datos);
  return <Contexto.Provider value={estado}>{children}</Contexto.Provider>;
}
