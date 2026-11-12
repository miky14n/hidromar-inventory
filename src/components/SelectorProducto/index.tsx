"use client";

import { useState } from "react";
import type { Producto, Existencia } from "@/lib/tipos/inventario";

export type PrecioVenta = { productoId: string; tipo: string; precio: number };
export type LineaVenta = { productoId: string; cantidad: number; tipo: "public" | "wholesale"; precio: string };
const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function SelectorProducto({ tienda, tipo, productos, existencias, precios, lineas, alAgregar }: {
  tienda: string; tipo: "public" | "wholesale"; productos: Producto[]; existencias: Existencia[];
  precios: PrecioVenta[]; lineas: LineaVenta[]; alAgregar: (linea: LineaVenta) => void;
}) {
  const [producto, setProducto] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [cantidad, setCantidad] = useState("1");
  const [aviso, setAviso] = useState("");
  const normalizar = (valor: string) => valor.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");
  const consulta = normalizar(busqueda.trim());
  const resultados = consulta ? productos.filter((p) => p.activo && [p.nombre, p.codigo, p.detalle].some((v) => normalizar(v).includes(consulta))) : [];
  function agregar() {
    const unidades = Number(cantidad);
    const precio = precios.find((p) => p.productoId === producto && p.tipo === tipo);
    const saldo = existencias.find((s) => s.productoId === producto && s.ubicacionId === tienda)?.cantidad ?? 0;
    if (!precio || !productos.some((p) => p.id === producto && p.activo) || lineas.some((l) => l.productoId === producto) || !Number.isSafeInteger(unidades) || unidades < 1 || unidades > saldo) { setAviso("Selecciona un producto con precio vigente y una cantidad disponible."); return; }
    alAgregar({ productoId: producto, cantidad: unidades, tipo, precio: String(precio.precio) });
    setProducto(""); setBusqueda(""); setCantidad("1"); setAviso("");
  }
  return <>
    <div className="venta-busqueda"><label className="transfer-field"><span>Buscar producto</span><input type="search" value={busqueda} onChange={(e) => { setBusqueda(e.target.value); setProducto(""); setAviso(""); }} placeholder="Escribe el nombre, código o medida" autoComplete="off" aria-describedby="venta-busqueda-ayuda"/></label><p id="venta-busqueda-ayuda" className="transfer-footnote">{!tienda ? "Selecciona una tienda para comprobar sus existencias." : producto ? "Producto seleccionado. Edita la búsqueda para elegir otro." : "Selecciona un resultado para agregarlo a la venta."}</p>
      {consulta && !producto && <div className="venta-resultados" aria-label="Resultados de búsqueda" aria-live="polite">{resultados.length === 0 ? <p className="venta-sin-resultados">No encontramos productos con ese nombre, código o medida.</p> : resultados.slice(0, 30).map((p) => { const saldo = existencias.find((s) => s.productoId === p.id && s.ubicacionId === tienda)?.cantidad ?? 0; const precio = precios.find((v) => v.productoId === p.id && v.tipo === tipo); const agregado = lineas.some((l) => l.productoId === p.id); const motivo = !tienda ? "Selecciona una tienda" : agregado ? "Ya está en la venta" : saldo <= 0 ? "Sin existencias en esta tienda" : !precio ? "Sin precio vigente" : `Disponible: ${saldo} · Bs ${dinero.format(precio.precio)}`; return <button type="button" key={p.id} className="venta-resultado" disabled={!tienda || agregado || saldo <= 0 || !precio} aria-pressed={false} onClick={() => { setProducto(p.id); setAviso(""); }}><span><strong>{p.nombre}</strong><small>{p.codigo || "Sin código"}{p.detalle ? ` · ${p.detalle}` : ""}</small></span><span className="venta-resultado-estado">{motivo}</span></button>; })}{resultados.length > 30 && <p className="venta-sin-resultados">Mostrando 30 resultados. Escribe más caracteres para precisar la búsqueda.</p>}</div>}
    </div>
    <div className="grid"><label className="transfer-field"><span>Producto seleccionado</span><input readOnly value={productos.find((p) => p.id === producto)?.nombre ?? "Selecciona un resultado"}/></label><label className="transfer-field"><span>Cantidad</span><input type="number" min="1" step="1" value={cantidad} onChange={(e) => setCantidad(e.target.value)}/></label><button type="button" className="transfer-add" disabled={!producto} onClick={agregar}>＋ Agregar producto</button></div>
    {aviso && <p className="feedback" role="status">{aviso}</p>}
  </>;
}
