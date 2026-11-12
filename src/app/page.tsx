"use client";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosPanel } from "@/lib/tipos/respuestas";
import Navegacion from "@/components/Navegacion";
import Link from "next/link";

export default function Home() {
  const { datos, error } = useDatos<DatosPanel>("/api/panel");
  if (error) return <main className="content" role="alert">{error}</main>;
  if (!datos) return <main className="content" aria-live="polite">Cargando información…</main>;
  const { permisos, resumen } = datos;
  return <div className="shell"><Navegacion actual="inicio" permisos={permisos}/><main className="main"><header className="topbar"><span><span>Hidromar <span className="crumb">/</span> </span><strong>Inicio</strong></span><span className="top-tag">GESTIÓN DE INVENTARIO</span></header><div className="content home-content">
      <div className="home-heading"><div><div className="eyebrow"><span /> PANEL GENERAL</div><h1>Tu operación empieza aquí<span>.</span></h1><p>Consulta tu inventario y accede rápidamente a las tareas del día.</p></div><div className="home-heading-badge"><span /> ESPACIO HIDROMAR</div></div>
      <section className="home-hero"><div className="home-hero-copy"><div className="home-hero-label"><span /> INVENTARIO EN ORDEN</div><h2>Todo lo que necesitas,<br />en un solo lugar<span>.</span></h2><p>Explora tus productos, revisa existencias y prepara ingresos de mercadería desde tu panel.</p><Link href="/inventario" className="home-hero-button">Ver existencias <span aria-hidden="true">↗</span></Link></div><div className="home-hero-graphic" aria-hidden="true"><div className="hero-ring hero-ring-one"/><div className="hero-ring hero-ring-two"/><div className="hero-box"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="m9 22 23-12 23 12v22L32 56 9 44z"/><path d="m9 22 23 12 23-12M32 34v22M21 16l23 12"/></svg></div><span className="hero-spark">✦</span><span className="hero-mini">GESTIÓN<br/>DE INVENTARIO</span></div></section>
      <section className="home-section"><div className="home-section-title"><div><span>RESUMEN GENERAL</span><h2>Un vistazo a tu inventario</h2></div></div><div className="home-stats">
        <div className="home-stat"><div className="home-stat-top"><span className="home-stat-icon blue">▦</span><span>CATÁLOGO</span></div><strong>{resumen.productos.toString().padStart(2, "0")}</strong><p>Productos registrados</p><small>{resumen.activos} productos activos</small></div>
        <div className="home-stat"><div className="home-stat-top"><span className="home-stat-icon yellow">⌂</span><span>UBICACIONES</span></div><strong>{resumen.ubicaciones.toString().padStart(2, "0")}</strong><p>Tiendas y almacenes</p><small>Ubicaciones activas</small></div>
        <div className="home-stat"><div className="home-stat-top"><span className="home-stat-icon red">○</span><span>EXISTENCIAS</span></div><strong>{resumen.sinStock.toString().padStart(2, "0")}</strong><p>Productos sin existencias</p><small>Considerando todas las ubicaciones</small></div>
      </div></section>
      <section className="home-section"><div className="home-section-title"><div><span>ACCESOS RÁPIDOS</span><h2>¿Qué necesitas hacer?</h2></div><p>Elige una opción para continuar</p></div><div className="home-actions">
        <Link href="/productos" className="home-action"><span className="home-action-icon">▦</span><span className="home-action-copy"><strong>Ver productos</strong><small>Busca y consulta tu catálogo.</small></span><span className="home-action-arrow">↗</span></Link>
        <Link href="/inventario" className="home-action"><span className="home-action-icon">⌂</span><span className="home-action-copy"><strong>Consultar existencias</strong><small>Revisa cantidades por ubicación.</small></span><span className="home-action-arrow">↗</span></Link>
        {permisos.includes("ingresos:gestionar") && <Link href="/ingresos" className="home-action"><span className="home-action-icon">＋</span><span className="home-action-copy"><strong>Registrar mercadería</strong><small>Prepara un nuevo ingreso.</small></span><span className="home-action-arrow">↗</span></Link>}
      </div></section>
    <footer>HIDROMAR <span>·</span> Gestión de inventario</footer></div></main></div>;
}
