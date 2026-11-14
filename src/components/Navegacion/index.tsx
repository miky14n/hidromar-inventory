"use client";

import Link from "next/link";
import { useState } from "react";
import CerrarSesion from "@/components/CerrarSesion";
import type { Permiso } from "@/lib/tipos/permisos";

function Icono({ tipo }: { tipo: "inicio" | "productos" | "ingresos" | "inventario" | "traspasos" | "ventas" | "caja" | "reportes" | "usuarios" | "facturas" }) {
  return <svg className="h-5 w-5 max-[760px]:h-[18px] max-[760px]:w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {tipo === "facturas" ? <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/></> : tipo === "usuarios" ? <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M17 7a3 3 0 0 1 0 6m1 3a4 4 0 0 1 3 4"/></> : tipo === "reportes" ? <><path d="M4 20V4h16v16zM8 16v-4m4 4V8m4 8v-6" /></> : tipo === "caja" ? <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 12h18M7 16h3M7 7V4h10v3"/></> : tipo === "ventas" ? <><path d="M3 4h2l2 11h11l3-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></> : tipo === "traspasos" ? <><path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4" /></> : tipo === "inicio" ? <><path d="M3 10.5 12 3l9 7.5" /><path d="M5.5 9.5v10h13v-10M10 19.5v-6h4v6" /></> : tipo === "productos" ? <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></> : tipo === "inventario" ? <><path d="M3 10 12 4l9 6v10H3z" /><path d="M8 20v-7h8v7M3 10h18" /></> : <><path d="M4 8.5 12 4l8 4.5v8L12 21l-8-4.5z" /><path d="M4.5 8.8 12 13l7.5-4.2M12 13v8M12 6.5v4M10 8.5h4" /></>}
  </svg>;
}

export default function Navegacion({ actual, permisos }: { actual: "inicio" | "productos" | "ingresos" | "inventario" | "traspasos" | "ventas" | "caja" | "reportes" | "usuarios" | "facturas"; permisos: Permiso[] }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const enlaces = [
    { id: "inicio" as const, href: "/", titulo: "Inicio", detalle: "Resumen general" },
    { id: "productos" as const, href: "/productos", titulo: "Productos", detalle: "Catálogo de productos" },
    { id: "inventario" as const, href: "/inventario", titulo: "Existencias", detalle: "Tienda y almacén" },
    { id: "ventas" as const, href: "/ventas", titulo: "Ventas", detalle: "Registrar una venta" },
    { id: "caja" as const, href: "/caja", titulo: "Caja", detalle: "Apertura y cierre" },
    { id: "ingresos" as const, href: "/ingresos", titulo: "Ingresos", detalle: "Ingreso de mercadería" },
    { id: "traspasos" as const, href: "/traspasos", titulo: "Traspasos", detalle: "Movimientos entre ubicaciones" },
    { id: "facturas" as const, href: "/facturas", titulo: "Facturas", detalle: "Registro de comprobantes" },
    { id: "reportes" as const, href: "/reportes", titulo: "Reportes", detalle: "Ventas e inventario" },
    { id: "usuarios" as const, href: "/usuarios", titulo: "Usuarios", detalle: "Accesos y roles" },
  ];
  return <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-[linear-gradient(165deg,#082d66_0%,#061d43_100%)] px-4 pb-5 pt-7 text-white max-[760px]:min-h-0 max-[760px]:w-full max-[760px]:gap-3.5 max-[760px]:px-[18px] max-[760px]:pb-3 max-[760px]:pt-3.5 max-[420px]:gap-[11px] max-[420px]:px-3.5">
    <div className="flex items-center justify-between px-2 pb-[33px] pt-0.5 max-[760px]:p-0">
      <div className="flex items-center gap-3 max-[760px]:gap-2.5"><div className="flex h-[42px] w-[42px] items-center justify-center rounded-xl bg-[#f4d53b] text-[23px] font-extrabold text-[#092658] shadow-[0_5px_18px_#00173555] max-[760px]:h-9 max-[760px]:w-9 max-[760px]:text-xl">H<span className="text-2xl text-[#e51a3a]">.</span></div><div><strong className="block text-[15px] tracking-[.12em] max-[760px]:text-[13px]">HIDROMAR</strong><span className="mt-[5px] block text-[9px] tracking-[.11em] text-[#b7c8e0] max-[760px]:text-[8px]">INVENTARIO &amp; GESTIÓN</span></div></div>
      <button type="button" className="hidden min-h-11 items-center gap-2 rounded-xl border border-white/20 px-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#f4d53b] max-[760px]:flex" aria-controls="navegacion-principal" aria-expanded={menuAbierto} onClick={() => setMenuAbierto((abierto) => !abierto)}>
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">{menuAbierto ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
        {menuAbierto ? "Cerrar" : "Menú"}
      </button>
    </div>
    <div className="mx-[11px] mb-3 text-[9px] font-bold tracking-[.13em] text-[#91a8c9] max-[760px]:hidden">ESPACIO DE TRABAJO</div>
    <nav id="navegacion-principal" className={`grid gap-[7px] max-[760px]:grid-cols-2 max-[760px]:gap-2 ${menuAbierto ? "max-[760px]:grid" : "max-[760px]:hidden"}`} aria-label="Navegación principal">
      {enlaces.filter((enlace) => (enlace.id !== "ingresos" || permisos.includes("ingresos:gestionar")) && (enlace.id !== "reportes" || permisos.includes("reportes:financieros")) && (enlace.id !== "usuarios" || permisos.includes("usuarios:crear")) && (enlace.id !== "facturas" || permisos.includes("facturas:gestionar"))).map((enlace) => {
        const activo = actual === enlace.id;
        return <Link key={enlace.id} href={enlace.href} onClick={() => setMenuAbierto(false)} className={`relative flex items-center gap-3 rounded-[11px] border p-3 no-underline transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#f4d53b] max-[760px]:min-h-[50px] max-[760px]:min-w-0 max-[760px]:gap-2 max-[760px]:px-2.5 max-[760px]:py-[7px] ${activo ? "border-white bg-white text-[#123360] shadow-[0_5px_16px_#00173540] before:absolute before:-left-4 before:h-[27px] before:w-[3px] before:rounded-r before:bg-[#f4d53b] before:content-[''] max-[760px]:before:hidden" : "border-transparent text-[#b9cbe3] hover:bg-white/7 hover:text-white"}`} aria-current={activo ? "page" : undefined}>
          <span className={`grid h-[37px] w-[37px] shrink-0 place-items-center rounded-[9px] max-[760px]:h-8 max-[760px]:w-8 ${activo ? "bg-[#eaf2ff] text-[#0759bd]" : "bg-white/6 text-[#b9d0ed]"}`}><Icono tipo={enlace.id} /></span><span className="min-w-0 flex-1"><strong className="block text-[13px] leading-tight max-[760px]:whitespace-nowrap max-[760px]:text-xs max-[420px]:text-[11px]">{enlace.titulo}</strong><small className={`mt-1 block text-[10px] leading-[1.3] max-[760px]:hidden ${activo ? "text-[#7188a5]" : "text-[#9eb4d2]"}`}>{enlace.detalle}</small></span><span className={`text-[21px] max-[760px]:hidden ${activo ? "text-[#0759bd]" : "text-[#8aa3c6]"}`} aria-hidden="true">›</span>
        </Link>;
      })}
      <CerrarSesion />
    </nav>
    <div className="mt-auto flex items-center gap-2.5 border-t border-white/13 px-2 pt-[19px] max-[760px]:hidden"><div className="grid h-9 w-9 place-items-center rounded-full bg-white/8 font-bold">H</div><div><strong className="block text-xs">Hidromar</strong><span className="mt-[5px] block text-[10px] text-[#a8bdd8]">Panel de gestión</span></div><span className="ml-auto h-[7px] w-[7px] rounded-full bg-[#f4d53b]" aria-hidden="true" /></div>
  </aside>;
}
