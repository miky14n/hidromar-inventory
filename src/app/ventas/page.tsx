"use client";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosVentas } from "@/lib/tipos/respuestas";
import Navegacion from "@/components/Navegacion";
import ContextoVenta from "@/lib/ventas/contexto";
import AvisosVenta from "@/components/AvisosVenta";
import DatosVenta from "@/components/DatosVenta";
import ResumenVenta from "@/components/ResumenVenta";
import DialogoVenta from "@/components/DialogoVenta";

export default function VentasPage() {
  const { datos, error } = useDatos<DatosVentas>("/api/ventas");
  if (error) return <main className="content" role="alert">{error}</main>;
  if (!datos) return <main className="content" aria-live="polite">Cargando información…</main>;
  const { permisos, inventario, precios, tiendasConCaja } = datos;
  return <div className="shell"><Navegacion actual="ventas" permisos={permisos}/><main className="main"><header className="topbar"><span><span>Hidromar <span className="crumb">/</span> </span><strong>Ventas</strong></span><span className="top-tag">PUNTO DE VENTA</span></header><div className="content stock-content"><div className="stock-page-heading"><div><div className="eyebrow"><span/> PUNTO DE VENTA</div><h1>Registrar venta</h1><p>Selecciona una tienda, agrega productos y confirma el cobro.</p></div></div><ContextoVenta puedePrecioMayorista={permisos.includes("productos:gestionar")} {...inventario} tiendasConCaja={tiendasConCaja} precios={permisos.includes("productos:gestionar") ? precios : precios.filter((p) => p.tipo === "public")}><AvisosVenta /><div className="transfer-layout"><DatosVenta /><ResumenVenta /></div><DialogoVenta /></ContextoVenta></div></main></div>;
}
