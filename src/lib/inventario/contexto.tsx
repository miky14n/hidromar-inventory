"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import type { Producto, Ubicacion, Existencia } from "@/lib/tipos/inventario";
type Datos = { productos: Producto[]; ubicaciones: Ubicacion[]; existencias: Existencia[] };
function useEstado({ productos: productosDemo, ubicaciones: ubicacionesDemo, existencias: existenciasDemo }: Datos) {
  const [busqueda, setBusqueda] = useState("");
  const [ubicacion, setUbicacion] = useState("todas");
  const texto = busqueda.trim().toLocaleLowerCase("es");
  const productos = productosDemo.flatMap((producto) => {
    const coincide = [producto.codigo, producto.nombre, producto.detalle].some((campo) => campo.toLocaleLowerCase("es").includes(texto));
    const saldos = existenciasDemo.filter((saldo) => saldo.productoId === producto.id && (ubicacion === "todas" || saldo.ubicacionId === ubicacion));
    if (!coincide || saldos.length === 0) return [];
    return [{ producto, saldos, total: saldos.reduce((suma, saldo) => suma + saldo.cantidad, 0) }];
  });
  const nombreUbicacion = ubicacionesDemo.find((item) => item.id === ubicacion)?.nombre;
  const sinExistencias = productos.filter(({ total }) => total === 0).length;
  const lugaresVisibles = new Set(productos.flatMap(({ saldos }) => saldos.map((saldo) => saldo.ubicacionId))).size;

  return { busqueda, setBusqueda, ubicacion, setUbicacion, productos, ubicacionesDemo, nombreUbicacion, sinExistencias, lugaresVisibles };
}
type Estado = ReturnType<typeof useEstado>;
const Contexto = createContext<Estado | null>(null);
export function useExistencias() { const estado = useContext(Contexto); if (!estado) throw new Error("Falta el contexto de existencias"); return estado; }
export default function ContextoExistencias({ children, ...datos }: Datos & { children: ReactNode }) { const estado = useEstado(datos); return <Contexto.Provider value={estado}>{children}</Contexto.Provider>; }
