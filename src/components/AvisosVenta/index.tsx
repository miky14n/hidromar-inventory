"use client";
import Link from "next/link";
import { useVenta } from "@/lib/ventas/contexto";

export default function AvisosVenta() {
  const { tiendas, tienda, metodo, cajaAbierta } = useVenta();
  return (
    <>
      {tiendas.length === 0 && (
        <div className="mb-[22px] rounded-[9px] border border-[#cddff6] bg-[#f0f6ff] p-[15px_18px] text-xs text-[#164f91]">
          No hay tiendas activas. Un administrador debe registrar una tienda para comenzar.
        </div>
      )}
      {tienda && metodo === "cash" && !cajaAbierta && (
        <div className="mb-[22px] flex items-start gap-3 rounded-[9px] border border-[#cddff6] bg-[#f0f6ff] p-[15px_18px] [&_p]:mt-[3px] [&_p]:text-xs [&_p]:text-[#536e91] [&_strong]:text-xs [&_strong]:text-[#164f91]">
          <span className="grid h-[19px] w-[19px] shrink-0 place-items-center rounded-full border-[1.5px] border-[#1260bc] text-xs font-bold text-[#0759bd]">i</span>
          <div>
            <strong>Tu caja está cerrada en esta tienda.</strong>
            <p>
              Antes de confirmar una venta en efectivo, <Link className="font-semibold text-[#0759bd] underline" href="/caja">abre tu caja</Link>.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
