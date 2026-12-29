"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import type { Producto, Ubicacion, Existencia } from "@/lib/tipos/inventario";
type Datos = { productos: Producto[]; ubicaciones: Ubicacion[]; existencias: Existencia[] };
function useEstado({ productos: productosDemo, ubicaciones: ubicacionesDemo, existencias: existenciasDemo }: Datos) {
  const [busqueda, setBusqueda] = useState("");
  const [ubicacion, setUbicacion] = useState("todas");
  const texto = busqueda.trim().toLocaleLowerCase("es");
  const saldosPorProducto = new Map<string, Existencia[]>();
  for (const saldo of existenciasDemo) {
    if (ubicacion !== "todas" && saldo.ubicacionId !== ubicacion) continue;
    const saldos = saldosPorProducto.get(saldo.productoId) ?? [];
    saldos.push(saldo);
    saldosPorProducto.set(saldo.productoId, saldos);
  }
  const productos = productosDemo.flatMap((producto) => {
    const coincide = [producto.codigo, producto.nombre, producto.detalle, producto.grupo, producto.subgrupo ?? ""].some((campo) => campo.toLocaleLowerCase("es").includes(texto));
    const saldos = saldosPorProducto.get(producto.id) ?? [];
    if (!coincide || (saldos.length === 0 && ubicacion !== "todas")) return [];
    return [{ producto, saldos, total: saldos.reduce((suma, saldo) => suma + saldo.cantidad, 0) }];
  });
  const nombreUbicacion = ubicacionesDemo.find((item) => item.id === ubicacion)?.nombre;
  const sinExistencias = productos.filter(({ producto, saldos, total }) => producto.unidad && saldos.length > 0 && total === 0).length;
  const lugaresVisibles = new Set(productos.flatMap(({ saldos }) => saldos.map((saldo) => saldo.ubicacionId))).size;

  return { busqueda, setBusqueda, ubicacion, setUbicacion, productos, ubicacionesDemo, nombreUbicacion, sinExistencias, lugaresVisibles };
}
type Estado = ReturnType<typeof useEstado>;
const Contexto = createContext<Estado | null>(null);
export function useExistencias() { const estado = useContext(Contexto); if (!estado) throw new Error("Falta el contexto de existencias"); return estado; }
export default function ContextoExistencias({ children, ...datos }: Datos & { children: ReactNode }) { const estado = useEstado(datos); return <Contexto.Provider value={estado}>{children}</Contexto.Provider>; }
