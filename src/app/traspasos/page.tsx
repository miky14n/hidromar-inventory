"use client";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosTraspasos } from "@/lib/tipos/respuestas";
import Link from "next/link";
import Navegacion from "@/components/Navegacion";
import ContextoTraspaso from "@/lib/traspasos/contexto";
import DatosTraspaso from "@/components/DatosTraspaso";
import ResumenTraspaso from "@/components/ResumenTraspaso";

export default function TraspasosPage() {
  const { datos, error } = useDatos<DatosTraspasos>("/api/traspasos");
  if (error) return <main className="content" role="alert">{error}</main>;
  if (!datos) return <main className="content" aria-live="polite">Cargando información…</main>;
  const { permisos, inventario, precios } = datos;
  return <div className="shell"><Navegacion actual="traspasos" permisos={permisos}/><main className="main"><header className="topbar"><span><span>Inventario <span className="crumb">/</span> </span><strong>Traspasos</strong></span><span className="top-tag">GESTIÓN DE INVENTARIO</span></header><div className="content stock-content"><div className="stock-page-heading"><div><div className="eyebrow"><span /> MOVIMIENTOS DE INVENTARIO</div><h1>Traspasos</h1><p>Prepara el traslado de mercadería entre ubicaciones.</p></div><Link className="transfer-history-link" href="/traspasos/historial">Ver historial <span aria-hidden="true">↗</span></Link></div>{inventario.ubicaciones.length < 2 && <div className="notice">Registra al menos dos ubicaciones para realizar un traspaso.</div>}<ContextoTraspaso {...inventario} precios={precios}><div className="transfer-layout"><DatosTraspaso /><ResumenTraspaso /></div></ContextoTraspaso><footer>HIDROMAR <span>·</span> Gestión de inventario</footer></div></main></div>;
}
