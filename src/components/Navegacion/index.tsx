import Link from "next/link";
import CerrarSesion from "@/components/CerrarSesion";
import type { Permiso } from "@/lib/tipos/permisos";

function Icono({ tipo }: { tipo: "inicio" | "productos" | "ingresos" | "inventario" | "traspasos" | "ventas" | "caja" | "reportes" | "usuarios" }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {tipo === "usuarios" ? <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M17 7a3 3 0 0 1 0 6m1 3a4 4 0 0 1 3 4"/></> : tipo === "reportes" ? <><path d="M4 20V4h16v16zM8 16v-4m4 4V8m4 8v-6" /></> : tipo === "caja" ? <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 12h18M7 16h3M7 7V4h10v3"/></> : tipo === "ventas" ? <><path d="M3 4h2l2 11h11l3-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></> : tipo === "traspasos" ? <><path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4" /></> : tipo === "inicio" ? <><path d="M3 10.5 12 3l9 7.5" /><path d="M5.5 9.5v10h13v-10M10 19.5v-6h4v6" /></> : tipo === "productos" ? <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></> : tipo === "inventario" ? <><path d="M3 10 12 4l9 6v10H3z" /><path d="M8 20v-7h8v7M3 10h18" /></> : <><path d="M4 8.5 12 4l8 4.5v8L12 21l-8-4.5z" /><path d="M4.5 8.8 12 13l7.5-4.2M12 13v8M12 6.5v4M10 8.5h4" /></>}
  </svg>;
}

export default function Navegacion({ actual, permisos }: { actual: "inicio" | "productos" | "ingresos" | "inventario" | "traspasos" | "ventas" | "caja" | "reportes" | "usuarios"; permisos: Permiso[] }) {
  const enlaces = [
    { id: "inicio" as const, href: "/", titulo: "Inicio", detalle: "Resumen general" },
    { id: "productos" as const, href: "/productos", titulo: "Productos", detalle: "Catálogo de productos" },
    { id: "inventario" as const, href: "/inventario", titulo: "Existencias", detalle: "Tienda y almacén" },
    { id: "ventas" as const, href: "/ventas", titulo: "Ventas", detalle: "Registrar una venta" },
    { id: "caja" as const, href: "/caja", titulo: "Caja", detalle: "Apertura y cierre" },
    { id: "ingresos" as const, href: "/ingresos", titulo: "Ingresos", detalle: "Ingreso de mercadería" },
    { id: "traspasos" as const, href: "/traspasos", titulo: "Traspasos", detalle: "Movimientos entre ubicaciones" },
    { id: "reportes" as const, href: "/reportes", titulo: "Reportes", detalle: "Ventas e inventario" },
    { id: "usuarios" as const, href: "/usuarios", titulo: "Usuarios", detalle: "Accesos y roles" },
  ];
  return <aside className="sidebar">
    <div className="brand"><div className="brand-mark">H<span>.</span></div><div className="brand-copy"><strong>HIDROMAR</strong><span>INVENTARIO &amp; GESTIÓN</span></div></div>
    <div className="sidebar-label">ESPACIO DE TRABAJO</div>
    <nav className="nav-list" aria-label="Navegación principal">
      {enlaces.filter((enlace) => (enlace.id !== "ingresos" || permisos.includes("ingresos:gestionar")) && (enlace.id !== "reportes" || permisos.includes("reportes:financieros")) && (enlace.id !== "usuarios" || permisos.includes("usuarios:crear"))).map((enlace) => <Link key={enlace.id} href={enlace.href} className={`nav-item ${actual === enlace.id ? "is-active" : ""}`} aria-current={actual === enlace.id ? "page" : undefined}>
        <span className="nav-icon"><Icono tipo={enlace.id} /></span><span className="nav-copy"><strong>{enlace.titulo}</strong><small>{enlace.detalle}</small></span><span className="nav-arrow" aria-hidden="true">›</span>
      </Link>)}
      <CerrarSesion />
    </nav>
    <div className="sidebar-bottom"><div className="avatar">H</div><div><strong>Hidromar</strong><span>Panel de gestión</span></div><span className="account-dot" aria-hidden="true" /></div>
  </aside>;
}
