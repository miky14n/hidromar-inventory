"use client";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosHistorial } from "@/lib/tipos/respuestas";
import Link from "next/link";
import Navegacion from "@/components/Navegacion";
import HistorialTraspasos from "@/components/HistorialTraspasos";

export default function HistorialPage() {
  const { datos, error } = useDatos<DatosHistorial>("/api/traspasos/historial");
  if (error) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" role="alert">{error}</main>;
  if (!datos) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" aria-live="polite">Cargando información…</main>;
  const { permisos, registros } = datos;
  const pendiente = registros.filter((item) => item.estado === "pendiente").length;
  return (
    <div className="flex min-h-screen max-[760px]:flex-col">
      <Navegacion actual="traspasos" permisos={permisos} />
      <main className="min-w-0 flex-1 bg-[#f2f6fa]">
        <header className="flex min-h-16 items-center justify-between border-b border-[#dce6f0] bg-white px-[6%] text-sm text-[#526b85] [&_strong]:font-bold [&_strong]:text-[#0759bd] max-[760px]:min-h-14 max-[760px]:px-5">
          <span>
            <span>Inventario <span className="px-2.5 text-[#c3d0d5]">/</span> </span>
            <span>Traspasos <span className="px-2.5 text-[#c3d0d5]">/</span> </span>
            <strong>Historial</strong>
          </span>
          <span className="text-[11px] font-bold tracking-[.1em] text-[#586f89] max-[760px]:hidden">GESTIÓN DE INVENTARIO</span>
        </header>
        <div className="m-auto max-w-[1220px] px-[6%] pb-8 pt-[38px] max-[760px]:px-5 max-[760px]:py-[26px] max-[420px]:px-3.5 max-[420px]:py-6">
          <div className="mb-6 flex items-end justify-between gap-5 max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-4 [&_h1]:mb-1.5 [&_h1]:mt-3 [&_h1]:text-[36px] [&_h1]:font-black [&_h1]:tracking-[-.035em] max-[760px]:[&_h1]:text-[28px] [&_p]:text-sm [&_p]:leading-[1.55] [&_p]:text-[#526b85]">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-[.15em] text-hidro-rojo [&>span]:h-[7px] [&>span]:w-[7px] [&>span]:rounded-full [&>span]:bg-[#e51937]">
                <span /> MOVIMIENTOS DE INVENTARIO
              </div>
              <h1>Historial de traspasos</h1>
              <p>Consulta los movimientos y revisa las recepciones pendientes.</p>
            </div>
            <Link href="/traspasos" className="inline-flex items-center gap-2.5 rounded-[7px] border-0 bg-[#0759bd] px-[18px] py-[13px] text-xs font-bold text-white no-underline hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51937] max-[760px]:w-full max-[760px]:justify-center [&>span:first-child]:text-[19px] [&>span:first-child]:leading-none">
              <span aria-hidden="true">＋</span> Nuevo traspaso
            </Link>
          </div>
          <section className="mb-6 grid grid-cols-3 gap-3.5 max-[760px]:gap-2">
            <div className="flex items-center gap-3 rounded-[11px] border border-[#e3ebf4] bg-white p-4 shadow-[0_5px_16px_#173c6809] max-[760px]:p-[12px_10px] [&>span:last-child]:min-w-0 [&_em]:mt-1 [&_em]:block [&_em]:not-italic [&_em]:text-[10px] [&_em]:text-[#8fa3ba] max-[760px]:[&_em]:hidden [&_small]:block [&_small]:text-[9px] [&_small]:font-bold [&_small]:tracking-[.08em] [&_small]:text-[#9aabbd] max-[420px]:[&_small]:text-[7px] [&_strong]:mt-1 [&_strong]:block [&_strong]:text-2xl [&_strong]:font-bold [&_strong]:leading-none [&_strong]:text-[#12396b] max-[760px]:[&_strong]:text-lg">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#ebf3ff] text-lg text-[#0759bd] max-[760px]:h-8 max-[760px]:w-8 max-[760px]:text-sm">↔</span>
              <span>
                <small>TRASPASOS</small>
                <strong>{registros.length.toString().padStart(2, "0")}</strong>
                <em>Movimientos en esta vista</em>
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-[11px] border border-[#e3ebf4] bg-white p-4 shadow-[0_5px_16px_#173c6809] max-[760px]:p-[12px_10px] [&>span:last-child]:min-w-0 [&_em]:mt-1 [&_em]:block [&_em]:not-italic [&_em]:text-[10px] [&_em]:text-[#8fa3ba] max-[760px]:[&_em]:hidden [&_small]:block [&_small]:text-[9px] [&_small]:font-bold [&_small]:tracking-[.08em] [&_small]:text-[#9aabbd] max-[420px]:[&_small]:text-[7px] [&_strong]:mt-1 [&_strong]:block [&_strong]:text-2xl [&_strong]:font-bold [&_strong]:leading-none [&_strong]:text-[#12396b] max-[760px]:[&_strong]:text-lg">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#fff7dd] text-lg text-[#a47e00] max-[760px]:h-8 max-[760px]:w-8 max-[760px]:text-sm">◷</span>
              <span>
                <small>PENDIENTES DE RECEPCIÓN</small>
                <strong>{pendiente.toString().padStart(2, "0")}</strong>
                <em>Por confirmar</em>
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-[11px] border border-[#e3ebf4] bg-white p-4 shadow-[0_5px_16px_#173c6809] max-[760px]:p-[12px_10px] [&>span:last-child]:min-w-0 [&_em]:mt-1 [&_em]:block [&_em]:not-italic [&_em]:text-[10px] [&_em]:text-[#8fa3ba] max-[760px]:[&_em]:hidden [&_small]:block [&_small]:text-[9px] [&_small]:font-bold [&_small]:tracking-[.08em] [&_small]:text-[#9aabbd] max-[420px]:[&_small]:text-[7px] [&_strong]:mt-1 [&_strong]:block [&_strong]:text-2xl [&_strong]:font-bold [&_strong]:leading-none [&_strong]:text-[#12396b] max-[760px]:[&_strong]:text-lg">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#e6f7ee] text-lg text-[#1c7446] max-[760px]:h-8 max-[760px]:w-8 max-[760px]:text-sm">✓</span>
              <span>
                <small>CONFIRMADOS</small>
                <strong>{(registros.length - pendiente).toString().padStart(2, "0")}</strong>
                <em>Recepciones confirmadas</em>
              </span>
            </div>
          </section>
          <HistorialTraspasos registrosIniciales={registros} />
          <footer className="mt-6 text-[10px] tracking-[.05em] text-[#a2b1b7] [&_span]:mx-1.5">HIDROMAR <span>·</span> Gestión de inventario</footer>
        </div>
      </main>
    </div>
  );
}
