"use client";
import { createContext, useContext, useState, useTransition, type ReactNode } from "react";
import type { Producto, Ubicacion, Existencia } from "@/lib/tipos/inventario";
import { crearTraspaso } from "@/lib/api/traspasos";
type Linea = { productoId: string; cantidad: number };
type Datos = { productos: Producto[]; ubicaciones: Ubicacion[]; existencias: Existencia[]; precios: Record<string, number> };
function useEstado({ productos: productosDemo, ubicaciones: ubicacionesDemo, existencias: existenciasDemo, precios: preciosDemo }: Datos) {
  const [origen, setOrigen] = useState("");
  const [destino, setDestino] = useState("");
  const [productoId, setProductoId] = useState("");
  const [cantidad, setCantidad] = useState("1");
  const [lineas, setLineas] = useState<Linea[]>([]);
  const [pago, setPago] = useState(false);
  const [aviso, setAviso] = useState("");
  const [pendiente, iniciarTransicion] = useTransition();
  const origenUbicacion = ubicacionesDemo.find((lugar) => lugar.id === origen);
  const destinoUbicacion = ubicacionesDemo.find((lugar) => lugar.id === destino);
  const entreTiendas = origenUbicacion?.tipo === "store" && destinoUbicacion?.tipo === "store" && origen !== destino;
  const disponibles = productosDemo.filter((producto) => producto.activo && producto.unidad && preciosDemo[producto.id] !== undefined && existenciasDemo.some((saldo) => saldo.productoId === producto.id && saldo.ubicacionId === origen && saldo.cantidad > 0) && !lineas.some((linea) => linea.productoId === producto.id));
  const total = lineas.reduce((suma, linea) => suma + linea.cantidad * preciosDemo[linea.productoId], 0);
  function agregar() {
    const unidades = Number(cantidad);
    const stock = existenciasDemo.find((saldo) => saldo.productoId === productoId && saldo.ubicacionId === origen)?.cantidad ?? 0;
    if (!productoId || !Number.isInteger(unidades) || unidades < 1 || unidades > stock) { setAviso("Selecciona un producto y una cantidad entera que no supere la existencia de origen."); return; }
    setLineas([...lineas, { productoId, cantidad: unidades }]); setProductoId(""); setCantidad("1"); setAviso("");
  }
  return { productosDemo, ubicacionesDemo, existenciasDemo, preciosDemo, origen, setOrigen, destino, setDestino, productoId, setProductoId, cantidad, setCantidad, lineas, setLineas, pago, setPago, aviso, setAviso, pendiente, iniciarTransicion, origenUbicacion, destinoUbicacion, entreTiendas, disponibles, total, agregar, crearTraspaso };
}
type Estado = ReturnType<typeof useEstado>;
const Contexto = createContext<Estado | null>(null);
export function useTraspaso() { const estado = useContext(Contexto); if (!estado) throw new Error("Falta el contexto de traspasos"); return estado; }
export default function ContextoTraspaso({ children, ...datos }: Datos & { children: ReactNode }) { const estado = useEstado(datos); return <Contexto.Provider value={estado}>{children}</Contexto.Provider>; }
