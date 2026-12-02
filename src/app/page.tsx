"use client";

import Link from "next/link";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosPanel } from "@/lib/tipos/respuestas";

export default function Home() {
  const { datos, error } = useDatos<DatosPanel>("/api/panel");
  if (error) return <main className="mx-auto max-w-5xl px-5 py-12 text-[#9f2639]" role="alert">{error}</main>;
  if (!datos) return <main className="mx-auto max-w-5xl px-5 py-12 text-[#405e7e]" aria-live="polite">Cargando información…</main>;

  const { permisos, resumen } = datos;
  const indicadores = [
    { titulo: "Productos", valor: resumen.productos, detalle: `${resumen.activos} activos en el catálogo`, href: "/productos", numero: "01", color: "bg-[#e9f2ff] text-hidro-azul" },
    { titulo: "Ubicaciones", valor: resumen.ubicaciones, detalle: "Tiendas y almacenes activos", href: "/inventario", numero: "02", color: "bg-[#fff5ca] text-[#775b00]" },
    { titulo: "Sin existencias", valor: resumen.sinStock, detalle: "En todas las ubicaciones", href: "/inventario", numero: "03", color: "bg-[#ffebee] text-[#a3243a]" },
  ];
  const acciones = [
    { titulo: "Registrar venta", detalle: "Productos, cobro y comprobación", href: "/ventas", icono: "↗", etiqueta: "VENTAS" },
    { titulo: "Consultar existencias", detalle: "Revisa el inventario por ubicación", href: "/inventario", icono: "▦", etiqueta: "INVENTARIO" },
    { titulo: "Mover mercadería", detalle: "Registra y confirma traspasos", href: "/traspasos", icono: "⇄", etiqueta: "TRASPASOS" },
    ...(permisos.includes("ingresos:gestionar") ? [{ titulo: "Registrar ingreso", detalle: "Añade mercadería a tu inventario", href: "/ingresos", icono: "+", etiqueta: "INGRESOS" }] : []),
  ];

  return <div className="flex min-h-screen max-[760px]:flex-col">

    <main className="min-w-0 flex-1 bg-hidro-fondo">
      <header className="flex min-h-16 items-center justify-between border-b border-[#dce6f0] bg-white px-[6%] max-[760px]:min-h-14 max-[760px]:px-5">
        <p className="text-sm font-semibold text-[#354e6c]">Panel <span className="mx-2 text-[#a3b5c7]">/</span> <span className="text-hidro-azul">Inicio</span></p>
        <span className="text-[11px] font-bold tracking-[.12em] text-[#586f89] max-[760px]:hidden">CENTRO DE OPERACIONES</span>
      </header>
      <div className="mx-auto max-w-[1320px] px-[6%] pb-12 pt-10 max-[760px]:px-5 max-[760px]:pt-7 max-[420px]:px-4">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-[11px] font-bold tracking-[.16em] text-hidro-azul">TU ESPACIO DE TRABAJO</p><h1 className="mt-2 text-[clamp(1.8rem,3vw,2.7rem)] font-black leading-tight tracking-[-.04em] text-hidro-texto">Todo bajo control<span className="text-hidro-azul">.</span></h1><p className="mt-2 text-sm leading-6 text-[#526b85]">Un vistazo a tu inventario y a las tareas de cada día.</p></div>
          <span className="rounded-full border border-[#cadbe9] bg-white px-4 py-2 text-xs font-bold text-[#365575]">Panel general</span>
        </div>
        <section aria-labelledby="resumen-titulo" className="overflow-hidden rounded-[24px] bg-[linear-gradient(115deg,#07265d_0%,#0759bd_100%)] text-white shadow-[0_18px_45px_#0b2e521a]">
          <div className="relative flex items-start justify-between gap-6 overflow-hidden border-b border-white/15 px-7 py-7 max-[600px]:flex-col max-[600px]:gap-4 max-[600px]:p-5">
            <div aria-hidden="true" className="pointer-events-none absolute right-[18%] top-1/2 h-44 w-44 -translate-y-1/2 rounded-full border border-white/15 max-[600px]:right-[-55px] max-[600px]:h-32 max-[600px]:w-32"><div className="absolute inset-[-35px] rounded-full border border-white/10"/><div className="absolute inset-0 m-auto grid h-24 w-24 -rotate-8 place-items-center rounded-[25px] border border-white/25 bg-white/10 text-white shadow-[0_18px_34px_#001d5366] max-[600px]:h-16 max-[600px]:w-16"><svg className="h-14 w-14 max-[600px]:h-10 max-[600px]:w-10" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="m9 22 23-12 23 12v22L32 56 9 44z"/><path d="m9 22 23 12 23-12M32 34v22M21 16l23 12"/></svg></div></div>
            <div><p className="text-[11px] font-bold tracking-[.16em] text-hidro-amarillo">HIDROMAR / EN CIFRAS</p><h2 id="resumen-titulo" className="mt-3 text-2xl font-bold tracking-tight">Tu inventario de un vistazo</h2><p className="mt-2 max-w-lg text-sm leading-6 text-[#c4d7ed]">Consulta el estado general y entra al detalle cuando lo necesites.</p></div>
            <Link href="/inventario" className="relative inline-flex min-h-11 shrink-0 items-center gap-4 rounded-xl bg-white px-4 text-sm font-bold text-[#0752a9] no-underline transition-colors hover:bg-[#eaf3ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hidro-amarillo">Ver inventario <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="grid grid-cols-3 divide-x divide-white/15 max-[600px]:grid-cols-1 max-[600px]:divide-x-0 max-[600px]:divide-y">
            {indicadores.map((item) => <Link key={item.titulo} href={item.href} className="group flex min-w-0 flex-col p-7 text-white no-underline transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-hidro-amarillo max-[600px]:p-5">
              <div className="flex items-center justify-between"><span className={`grid h-9 w-9 place-items-center rounded-xl text-xs font-black ${item.color}`}>{item.numero}</span><span className="text-lg text-[#abc7e7] transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span></div>
              <strong className="mt-6 text-4xl font-black leading-none tracking-tight max-[600px]:mt-4">{item.valor}</strong><span className="mt-2 text-sm font-bold">{item.titulo}</span><span className="mt-1 text-xs leading-5 text-[#c4d7ed]">{item.detalle}</span>
            </Link>)}
          </div>
        </section>
        <section aria-labelledby="acciones-titulo" className="mt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div><p className="text-[11px] font-bold tracking-[.15em] text-hidro-azul">ACCESOS RÁPIDOS</p><h2 id="acciones-titulo" className="mt-2 text-2xl font-bold tracking-tight text-hidro-texto">¿Qué necesitas hacer?</h2></div><p className="text-sm text-[#526b85]">Continúa con una tarea</p></div>
          <div className="grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
            {acciones.map((accion) => <Link key={accion.href} href={accion.href} className="group flex min-h-[122px] items-center gap-4 rounded-2xl border border-[#dbe6f0] bg-white p-5 text-hidro-texto no-underline shadow-[0_4px_18px_#183c5b08] transition-all hover:-translate-y-0.5 hover:border-[#9bbce0] hover:shadow-[0_12px_28px_#183c5b12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hidro-azul">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#e9f2ff] text-2xl font-bold text-hidro-azul" aria-hidden="true">{accion.icono}</span><span className="min-w-0 flex-1"><span className="block text-[10px] font-bold tracking-[.12em] text-[#526f8d]">{accion.etiqueta}</span><strong className="mt-1 block text-base">{accion.titulo}</strong><span className="mt-1 block text-xs leading-5 text-[#526b85]">{accion.detalle}</span></span><span className="text-xl text-hidro-azul transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
            </Link>)}
          </div>
        </section>
        <footer className="mt-10 border-t border-[#dce6f0] pt-5 text-xs text-[#607b95]">Hidromar · Gestión de inventario</footer>
      </div>
    </main>
  </div>;
}
