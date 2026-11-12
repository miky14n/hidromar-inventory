"use client";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosHistorial } from "@/lib/tipos/respuestas";
import Link from "next/link";
import Navegacion from "@/components/Navegacion";
import HistorialTraspasos from "@/components/HistorialTraspasos";

export default function HistorialPage() {
  const { datos, error } = useDatos<DatosHistorial>("/api/traspasos/historial");
  if (error) return <main className="content" role="alert">{error}</main>;
  if (!datos) return <main className="content" aria-live="polite">Cargando información…</main>;
  const { permisos, registros } = datos;
  const pendiente = registros.filter((item) => item.estado === "pendiente").length;
  return <div className="shell"><Navegacion actual="traspasos" permisos={permisos}/><main className="main"><header className="topbar"><span><span>Inventario <span className="crumb">/</span> </span><span>Traspasos <span className="crumb">/</span> </span><strong>Historial</strong></span><span className="top-tag">GESTIÓN DE INVENTARIO</span></header><div className="content stock-content"><div className="stock-page-heading"><div><div className="eyebrow"><span /> MOVIMIENTOS DE INVENTARIO</div><h1>Historial de traspasos</h1><p>Consulta los movimientos y revisa las recepciones pendientes.</p></div><Link href="/traspasos" className="primary stock-add"><span aria-hidden="true">＋</span> Nuevo traspaso</Link></div><section className="history-overview"><div><span className="history-overview-icon">↔</span><span><small>TRASPASOS</small><strong>{registros.length.toString().padStart(2, "0")}</strong><em>Movimientos en esta vista</em></span></div><div><span className="history-overview-icon pending">◷</span><span><small>PENDIENTES DE RECEPCIÓN</small><strong>{pendiente.toString().padStart(2, "0")}</strong><em>Por confirmar</em></span></div><div><span className="history-overview-icon done">✓</span><span><small>CONFIRMADOS</small><strong>{(registros.length - pendiente).toString().padStart(2, "0")}</strong><em>Recepciones confirmadas</em></span></div></section><HistorialTraspasos registrosIniciales={registros} /><footer>HIDROMAR <span>·</span> Gestión de inventario</footer></div></main></div>;
}
