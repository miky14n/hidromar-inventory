"use client";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosCaja } from "@/lib/tipos/respuestas";
import Navegacion from "@/components/Navegacion";
import ContextoCaja from "@/lib/caja/contexto";
import ControlCaja from "@/components/ControlCaja";
import ResumenCaja from "@/components/ResumenCaja";
import MovimientosCaja from "@/components/MovimientosCaja";
import DialogoCierreCaja from "@/components/DialogoCierreCaja";
import HistorialCaja from "@/components/HistorialCaja";

export default function CajaPage() {
  const { datos, error } = useDatos<DatosCaja>("/api/caja");
  if (error) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" role="alert">{error}</main>;
  if (!datos) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" aria-live="polite">Cargando información…</main>;
  const { permisos, tiendas, historial } = datos;
  return (
    <div className="flex min-h-screen max-[760px]:flex-col">
      <Navegacion actual="caja" permisos={permisos} />
      <main className="min-w-0 flex-1">
        <header className="flex h-[70px] items-center justify-between border-b border-[#dfe8f1] bg-white px-[6%] text-xs text-[#8898a1] [&_strong]:font-semibold [&_strong]:text-[#374f5d] max-[760px]:px-5 max-[420px]:h-[55px]">
          <span>
            <span>Hidromar <span className="px-2.5 text-[#c3d0d5]">/</span> </span>
            <strong>Caja</strong>
          </span>
          <span className="text-[10px] tracking-[.1em] text-[#99a9b0] max-[760px]:hidden">CONTROL DE EFECTIVO</span>
        </header>
        <div className="m-auto max-w-[1220px] px-[6%] pb-8 pt-[38px] max-[760px]:px-5 max-[760px]:py-[26px] max-[420px]:px-3.5 max-[420px]:py-6">
          <div className="mb-6 flex items-end justify-between gap-5 max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-4 [&_h1]:mb-1.5 [&_h1]:mt-3 [&_h1]:text-[34px] [&_h1]:font-bold [&_h1]:tracking-[-.035em] max-[760px]:[&_h1]:text-[28px] [&_p]:text-sm [&_p]:leading-[1.55] [&_p]:text-[#687b92]">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-[.15em] text-[#0759bd] [&>span]:h-[7px] [&>span]:w-[7px] [&>span]:rounded-full [&>span]:bg-[#e51937]">
                <span /> CONTROL DE EFECTIVO
              </div>
              <h1>Caja</h1>
              <p>Abre tu caja por tienda, revisa tus cobros y registra el conteo al cerrar.</p>
            </div>
          </div>
          <div className="mb-[22px] flex items-start gap-3 rounded-[9px] border border-[#cddff6] bg-[#f0f6ff] p-[15px_18px] [&_p]:mt-[3px] [&_p]:text-xs [&_p]:text-[#536e91] [&_strong]:text-xs [&_strong]:text-[#164f91]">
            <span className="grid h-[19px] w-[19px] shrink-0 place-items-center rounded-full border-[1.5px] border-[#1260bc] text-xs font-bold text-[#0759bd]">i</span>
            <div>
              <strong>Operaciones en efectivo</strong>
              <p>Los cobros QR simulados no se registran como dinero recibido. Las ventas anteriores a la apertura no se incluyen automáticamente.</p>
            </div>
          </div>
          <ContextoCaja tiendas={tiendas}>
            <div className="grid grid-cols-[minmax(0,1fr)_300px] items-start gap-[18px] max-[1050px]:grid-cols-1">
              <ControlCaja />
              <ResumenCaja />
            </div>
            <MovimientosCaja />
            <DialogoCierreCaja />
          </ContextoCaja>
          <HistorialCaja historial={historial} />
          <footer className="mt-6 text-[10px] tracking-[.05em] text-[#a2b1b7] [&_span]:mx-1.5">HIDROMAR <span>·</span> Gestión de inventario</footer>
        </div>
      </main>
    </div>
  );
}
