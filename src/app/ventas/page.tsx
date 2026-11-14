"use client";
import { useDatos } from "@/lib/api/useDatos";
import Link from "next/link";
import type { DatosVentas } from "@/lib/tipos/respuestas";
import Navegacion from "@/components/Navegacion";
import ContextoVenta from "@/lib/ventas/contexto";
import AvisosVenta from "@/components/AvisosVenta";
import AvisoFacturas from "@/components/AvisoFacturas";
import DatosVenta from "@/components/DatosVenta";
import ResumenVenta from "@/components/ResumenVenta";
import DialogoVenta from "@/components/DialogoVenta";

export default function VentasPage() {
  const { datos, error } = useDatos<DatosVentas>("/api/ventas");
  if (error) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" role="alert">{error}</main>;
  if (!datos) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" aria-live="polite">Cargando información…</main>;
  const { permisos, inventario, precios, tiendasConCaja } = datos;
  return (
    <div className="flex min-h-screen max-[760px]:flex-col">
      <Navegacion actual="ventas" permisos={permisos} />
      <main className="min-w-0 flex-1">
        <header className="flex h-[70px] items-center justify-between border-b border-[#dfe8f1] bg-white px-[6%] text-xs text-[#8898a1] [&_strong]:font-semibold [&_strong]:text-[#374f5d] max-[760px]:px-5 max-[420px]:h-[55px]">
          <span>
            <span>Hidromar <span className="px-2.5 text-[#c3d0d5]">/</span> </span>
            <strong>Ventas</strong>
          </span>
          <span className="text-[10px] tracking-[.1em] text-[#99a9b0] max-[760px]:hidden">PUNTO DE VENTA</span>
        </header>
        <div className="m-auto max-w-[1220px] px-[6%] pb-8 pt-[38px] max-[760px]:px-5 max-[760px]:py-[26px] max-[420px]:px-3.5 max-[420px]:py-6">
          <div className="mb-6 flex items-end justify-between gap-5 max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-4 [&_h1]:mb-1.5 [&_h1]:mt-3 [&_h1]:text-[34px] [&_h1]:font-bold [&_h1]:tracking-[-.035em] max-[760px]:[&_h1]:text-[28px] [&_p]:text-sm [&_p]:leading-[1.55] [&_p]:text-[#687b92]">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-[.15em] text-[#0759bd] [&>span]:h-[7px] [&>span]:w-[7px] [&>span]:rounded-full [&>span]:bg-[#e51937]">
                <span /> PUNTO DE VENTA
              </div>
              <h1>Registrar venta</h1>
              <p>Selecciona una tienda, agrega productos y confirma el cobro.</p>
            </div>
            <Link href="/ventas/historial" className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#d6e5f5] bg-white px-4 py-3 text-xs font-bold text-[#0759bd] hover:bg-[#f1f7ff] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0759bd] max-[760px]:w-full">Ver historial de ventas <span aria-hidden="true">↗</span></Link>
          </div>
          <ContextoVenta
            puedePrecioMayorista={permisos.includes("productos:gestionar")}
            {...inventario}
            tiendasConCaja={tiendasConCaja}
            precios={permisos.includes("productos:gestionar") ? precios : precios.filter((p) => p.tipo === "public")}
          >
            <AvisoFacturas /><AvisosVenta />
            <div className="grid grid-cols-[minmax(0,1fr)_300px] items-start gap-[18px] max-[1050px]:grid-cols-1">
              <DatosVenta />
              <ResumenVenta />
            </div>
            <DialogoVenta />
          </ContextoVenta>
          <footer className="mt-6 text-[10px] tracking-[.05em] text-[#a2b1b7] [&_span]:mx-1.5">HIDROMAR <span>·</span> Gestión de inventario</footer>
        </div>
      </main>
    </div>
  );
}
