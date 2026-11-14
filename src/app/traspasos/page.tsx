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
  if (error) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" role="alert">{error}</main>;
  if (!datos) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" aria-live="polite">Cargando información…</main>;
  const { permisos, inventario, precios } = datos;
  return (
    <div className="flex min-h-screen max-[760px]:flex-col">
      <Navegacion actual="traspasos" permisos={permisos} />
      <main className="min-w-0 flex-1 bg-[#f2f6fa]">
        <header className="flex min-h-16 items-center justify-between border-b border-[#dce6f0] bg-white px-[6%] text-sm text-[#526b85] [&_strong]:font-bold [&_strong]:text-[#0759bd] max-[760px]:min-h-14 max-[760px]:px-5">
          <span>
            <span>Inventario <span className="px-2.5 text-[#c3d0d5]">/</span> </span>
            <strong>Traspasos</strong>
          </span>
          <span className="text-[11px] font-bold tracking-[.1em] text-[#586f89] max-[760px]:hidden">GESTIÓN DE INVENTARIO</span>
        </header>
        <div className="m-auto max-w-[1220px] px-[6%] pb-8 pt-[38px] max-[760px]:px-5 max-[760px]:py-[26px] max-[420px]:px-3.5 max-[420px]:py-6">
          <div className="mb-6 flex items-end justify-between gap-5 max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-4 [&_h1]:mb-1.5 [&_h1]:mt-3 [&_h1]:text-[36px] [&_h1]:font-black [&_h1]:tracking-[-.035em] max-[760px]:[&_h1]:text-[28px] [&_p]:text-sm [&_p]:leading-[1.55] [&_p]:text-[#526b85]">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-[.15em] text-hidro-rojo [&>span]:h-[7px] [&>span]:w-[7px] [&>span]:rounded-full [&>span]:bg-[#e51937]">
                <span /> MOVIMIENTOS DE INVENTARIO
              </div>
              <h1>Traspasos</h1>
              <p>Prepara el traslado de mercadería entre ubicaciones.</p>
            </div>
            <Link className="inline-flex items-center gap-3 rounded-lg border border-[#d6e5f5] bg-white px-4 py-3 text-xs font-bold text-[#0759bd] no-underline hover:bg-[#f1f7ff] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51a3a] max-[760px]:w-full max-[760px]:justify-center" href="/traspasos/historial">
              Ver historial <span aria-hidden="true">↗</span>
            </Link>
          </div>
          {inventario.ubicaciones.length < 2 && (
            <div className="mb-[22px] rounded-[9px] border border-[#cddff6] bg-[#f0f6ff] p-[15px_18px] text-xs text-[#164f91]">
              Registra al menos dos ubicaciones para realizar un traspaso.
            </div>
          )}
          <ContextoTraspaso {...inventario} precios={precios}>
            <div className="grid grid-cols-[minmax(0,1fr)_340px] items-start gap-[18px] max-[1050px]:grid-cols-1">
              <DatosTraspaso />
              <ResumenTraspaso />
            </div>
          </ContextoTraspaso>
          <footer className="mt-6 text-[10px] tracking-[.05em] text-[#a2b1b7] [&_span]:mx-1.5">HIDROMAR <span>·</span> Gestión de inventario</footer>
        </div>
      </main>
    </div>
  );
}
