"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useDatos } from "@/lib/api/useDatos";
import CerrarSesion from "@/components/CerrarSesion";
import AvisoFacturas from "@/components/AvisoFacturas";
import type { Permiso } from "@/lib/tipos/permisos";

function Icono({ tipo }: { tipo: "inicio" | "productos" | "ingresos" | "inventario" | "traspasos" | "ventas" | "caja" | "reportes" | "usuarios" | "facturas" }) {
  return <svg className="h-5 w-5 max-[760px]:h-[18px] max-[760px]:w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {tipo === "facturas" ? <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/></> : tipo === "usuarios" ? <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M17 7a3 3 0 0 1 0 6m1 3a4 4 0 0 1 3 4"/></> : tipo === "reportes" ? <><path d="M4 20V4h16v16zM8 16v-4m4 4V8m4 8v-6" /></> : tipo === "caja" ? <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M3 12h18M7 16h3M7 7V4h10v3"/></> : tipo === "ventas" ? <><path d="M3 4h2l2 11h11l3-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></> : tipo === "traspasos" ? <><path d="M4 8h15m-4-4 4 4-4 4M20 16H5m4-4-4 4 4 4" /></> : tipo === "inicio" ? <><path d="M3 10.5 12 3l9 7.5" /><path d="M5.5 9.5v10h13v-10M10 19.5v-6h4v6" /></> : tipo === "productos" ? <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></> : tipo === "inventario" ? <><path d="M3 10 12 4l9 6v10H3z" /><path d="M8 20v-7h8v7M3 10h18" /></> : <><path d="M4 8.5 12 4l8 4.5v8L12 21l-8-4.5z" /><path d="M4.5 8.8 12 13l7.5-4.2M12 13v8M12 6.5v4M10 8.5h4" /></>}
  </svg>;
}

type Seccion = "inicio" | "productos" | "ingresos" | "inventario" | "traspasos" | "ventas" | "caja" | "reportes" | "usuarios" | "facturas";

export default function Navegacion() {
  const ruta = usePathname();
  if (ruta === "/iniciar-sesion" || ruta === "/sin-acceso") return null;
  const seccion = ruta.split("/")[1];
  const secciones: Seccion[] = ["productos", "ingresos", "inventario", "traspasos", "ventas", "caja", "reportes", "usuarios", "facturas"];
  const actual: Seccion = secciones.find(item => item === seccion) ?? "inicio";
  return <MenuNavegacion actual={actual} />;
}

function MenuNavegacion({ actual }: { actual: Seccion }) {
  const { datos } = useDatos<{ permisos: Permiso[] }>("/api/panel?soloPermisos=1");
  const [menuAbierto, setMenuAbierto] = useState(false);
  const permisos = datos?.permisos ?? [];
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
  const visibles = datos ? enlaces.filter((enlace) => (enlace.id !== "ingresos" || permisos.includes("ingresos:gestionar")) && (enlace.id !== "reportes" || permisos.includes("reportes:financieros")) && (enlace.id !== "usuarios" || permisos.includes("usuarios:crear")) && (enlace.id !== "facturas" || permisos.includes("facturas:gestionar"))) : [];
  const grupos = [
    { titulo: "GENERAL", ids: ["inicio"] },
    { titulo: "OPERACIÓN", ids: ["ventas", "caja", "traspasos"] },
    { titulo: "MERCADERÍA", ids: ["productos", "inventario", "ingresos"] },
    { titulo: "ADMINISTRACIÓN", ids: ["facturas", "reportes", "usuarios"] },
  ];
  return <aside className="sticky top-0 flex h-dvh w-[248px] shrink-0 flex-col self-start bg-[linear-gradient(165deg,#082d66_0%,#061d43_100%)] px-4 py-6 text-white max-[760px]:static max-[760px]:h-auto max-[760px]:w-full max-[760px]:px-4 max-[760px]:py-3">
    {datos && <AvisoFacturas />}
    <div className="flex items-center justify-between gap-3 px-1 pb-6 max-[760px]:pb-0">
      <Link href="/" className="flex items-center gap-3 text-white no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-hidro-amarillo" onClick={() => setMenuAbierto(false)}>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-hidro-amarillo text-xl font-black text-[#092658]">H<span className="sr-only">idromar</span></span>
        <span><strong className="block text-[15px] font-black tracking-[.12em]">HIDROMAR<span className="text-[#e51a3a]">.</span></strong><span className="mt-1 block text-[10px] font-medium tracking-wide text-[#b3c8df]">Inventario y gestión</span></span>
      </Link>
      <button type="button" className="hidden min-h-11 items-center gap-2 rounded-xl border border-white/20 px-3 text-sm font-semibold hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hidro-amarillo max-[760px]:flex" aria-controls="navegacion-principal" aria-expanded={menuAbierto} onClick={() => setMenuAbierto((abierto) => !abierto)}>
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">{menuAbierto ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>{menuAbierto ? "Cerrar" : "Menú"}
      </button>
    </div>
    <nav id="navegacion-principal" className={`flex min-h-0 flex-1 flex-col gap-5 max-[760px]:pt-5 ${menuAbierto ? "max-[760px]:flex" : "max-[760px]:hidden"}`} aria-label="Navegación principal">
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto overscroll-contain max-[760px]:max-h-[55dvh] max-[760px]:flex-none">
      {grupos.map((grupo) => {
        const opciones = grupo.ids.flatMap((id) => visibles.filter((enlace) => enlace.id === id));
        if (!opciones.length) return null;
        return <div key={grupo.titulo}><p className="mb-2 px-3 text-[10px] font-bold tracking-[.13em] text-[#9eb6d3]">{grupo.titulo}</p><div className="grid gap-1 max-[760px]:grid-cols-2 max-[380px]:grid-cols-1">
          {opciones.map((enlace) => {
            const activo = actual === enlace.id;
            return <Link key={enlace.id} href={enlace.href} onClick={() => setMenuAbierto(false)} aria-current={activo ? "page" : undefined} className={`flex min-h-11 min-w-0 items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hidro-amarillo ${activo ? "bg-white text-[#123360]" : "text-[#c6d8eb] hover:bg-white/10 hover:text-white"}`}>
              <Icono tipo={enlace.id} /><span className="min-w-0 flex-1">{enlace.titulo}</span>{activo && <span className="h-1.5 w-1.5 rounded-full bg-hidro-amarillo" aria-hidden="true" />}
            </Link>;
          })}
        </div></div>;
      })}
      </div>
      <div className="shrink-0 border-t border-white/15 pt-3"><CerrarSesion /></div>
    </nav>
  </aside>;
}
