"use client";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosInventario } from "@/lib/tipos/respuestas";
import Link from "next/link";
import Navegacion from "@/components/Navegacion";
import ContextoExistencias from "@/lib/inventario/contexto";
import ResumenExistencias from "@/components/ResumenExistencias";
import ListaExistencias from "@/components/ListaExistencias";

export default function InventarioPage() {
  const { datos, error } = useDatos<DatosInventario>("/api/inventario");
  if (error) return <main className="content" role="alert">{error}</main>;
  if (!datos) return <main className="content" aria-live="polite">Cargando información…</main>;
  const { permisos, inventario } = datos;
  return <div className="shell"><Navegacion actual="inventario" permisos={permisos}/><main className="main"><header className="topbar"><span><span>Inventario <span className="crumb">/</span> </span><strong>Existencias</strong></span><span className="top-tag">GESTIÓN DE INVENTARIO</span></header><div className="content stock-content"><div className="stock-page-heading"><div><div className="eyebrow"><span /> CONTROL DE INVENTARIO</div><h1>Existencias</h1><p>Todo tu inventario, en un solo lugar.</p></div>{permisos.includes("ingresos:gestionar") && <Link href="/ingresos" className="primary stock-add"><span aria-hidden="true">＋</span> Registrar ingreso <span className="stock-add-arrow" aria-hidden="true">↗</span></Link>}</div><ContextoExistencias {...inventario}><ResumenExistencias /><ListaExistencias /></ContextoExistencias><footer>HIDROMAR <span>·</span> Gestión de inventario</footer></div></main></div>;
}
