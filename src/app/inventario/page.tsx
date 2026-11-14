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
  if (error) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" role="alert">{error}</main>;
  if (!datos) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" aria-live="polite">Cargando información…</main>;
  const { permisos, inventario } = datos;
  return <div className="flex min-h-screen max-[760px]:flex-col"><Navegacion actual="inventario" permisos={permisos}/><main className="min-w-0 flex-1 bg-[#f2f6fa]"><header className="flex min-h-16 items-center justify-between border-b border-[#dce6f0] bg-white px-[6%] text-sm text-[#526b85] [&_strong]:font-bold [&_strong]:text-[#0759bd] max-[760px]:min-h-14 max-[760px]:px-5"><span><span>Inventario <span className="px-2.5 text-[#c3d0d5]">/</span> </span><strong>Existencias</strong></span><span className="text-[11px] font-bold tracking-[.1em] text-[#586f89] max-[760px]:hidden">GESTIÓN DE INVENTARIO</span></header><div className="m-auto max-w-[1220px] px-[6%] pb-8 pt-[38px] max-[760px]:px-5 max-[760px]:py-[26px] max-[420px]:px-3.5 max-[420px]:py-6"><div className="mb-6 flex items-end justify-between gap-5 max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-4 [&_h1]:mb-1.5 [&_h1]:mt-3 [&_h1]:text-[34px] [&_h1]:font-bold [&_h1]:tracking-[-.035em] max-[760px]:[&_h1]:text-[28px] [&_p]:text-sm [&_p]:leading-[1.55] [&_p]:text-[#687b92]"><div><div className="flex items-center gap-2 text-[10px] font-bold tracking-[.15em] text-[#0759bd] [&>span]:h-[7px] [&>span]:w-[7px] [&>span]:rounded-full [&>span]:bg-[#e51937]"><span /> CONTROL DE INVENTARIO</div><h1>Existencias</h1><p>Todo tu inventario, en un solo lugar.</p></div>{permisos.includes("ingresos:gestionar") && <Link href="/ingresos" className="inline-flex items-center gap-2.5 rounded-[7px] border-0 bg-[#0759bd] px-[18px] py-[13px] text-xs font-bold text-white shadow-[0_7px_16px_#0759bd24] no-underline hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51937] max-[760px]:w-full max-[760px]:justify-center [&>span:first-child]:text-[19px] [&>span:first-child]:leading-none"><span aria-hidden="true">＋</span> Registrar ingreso <span className="ml-3 text-[15px] text-[#b4d4ff]" aria-hidden="true">↗</span></Link>}</div><ContextoExistencias {...inventario}><ResumenExistencias /><ListaExistencias /></ContextoExistencias><footer className="mt-6 text-[10px] tracking-[.05em] text-[#a2b1b7] [&_span]:mx-1.5">HIDROMAR <span>·</span> Gestión de inventario</footer></div></main></div>;
}
