"use client";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosCaja } from "@/lib/tipos/respuestas";
import Navegacion from "@/components/Navegacion";
import ContextoCaja from "@/lib/caja/contexto";
import ControlCaja from "@/components/ControlCaja";
import ResumenCaja from "@/components/ResumenCaja";
import MovimientosCaja from "@/components/MovimientosCaja";
import DialogoCierreCaja from "@/components/DialogoCierreCaja";
import HistorialCaja from "@/components/HistorialCaja";
export default function CajaPage() {
  const { datos, error } = useDatos<DatosCaja>("/api/caja");
  if (error) return <main className="content" role="alert">{error}</main>;
  if (!datos) return <main className="content" aria-live="polite">Cargando información…</main>;
  const { permisos, tiendas, historial } = datos;
  return <div className="shell"><Navegacion actual="caja" permisos={permisos}/><main className="main"><header className="topbar"><span><span>Hidromar <span className="crumb">/</span> </span><strong>Caja</strong></span><span className="top-tag">CONTROL DE EFECTIVO</span></header><div className="content stock-content">
    <div className="stock-page-heading"><div><div className="eyebrow"><span/> CONTROL DE EFECTIVO</div><h1>Caja</h1><p>Abre tu caja por tienda, revisa tus cobros y registra el conteo al cerrar.</p></div></div>
    <div className="notice"><span className="notice-icon">i</span><div><strong>Operaciones en efectivo</strong><p>Los cobros QR simulados no se registran como dinero recibido. Las ventas anteriores a la apertura no se incluyen automáticamente.</p></div></div>
    <ContextoCaja tiendas={tiendas}><div className="transfer-layout"><ControlCaja /><ResumenCaja /></div><MovimientosCaja /><DialogoCierreCaja /></ContextoCaja>
    <HistorialCaja historial={historial} />
  </div></main></div>;
}
