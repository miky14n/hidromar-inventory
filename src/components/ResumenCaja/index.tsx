"use client";
import { useCaja } from "@/lib/caja/contexto";

const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fecha = new Intl.DateTimeFormat("es-BO", { timeZone: "America/La_Paz", dateStyle: "medium", timeStyle: "short" });

export default function ResumenCaja() {
  const { tienda, esperado } = useCaja();
  return (
    <aside className="mb-5 rounded-2xl border border-[#dce6f0] bg-hidro-superficie p-6 shadow-[0_8px_28px_#173c6810] max-[760px]:p-5 max-[760px]:text-left [&_p]:text-xs">
      <span className="text-xs font-bold tracking-[.12em] text-hidro-azul">ESTADO DE TU CAJA</span>
      <h2 className="my-[10px_20px] text-[17px] font-bold">
        {!tienda ? "Selecciona una tienda" : tienda.sesionId ? "Caja abierta" : "Caja cerrada"}
      </h2>
      {tienda?.sesionId ? (
        <>
          <p className="my-3 text-xs text-[#637b95]">Abierta el {fecha.format(new Date(tienda.apertura!))}</p>
          <div className="my-3.5 flex justify-between gap-2.5 text-sm text-[#526b85] [&_strong]:text-[#345473]">
            <span>Monto inicial</span>
            <strong>Bs {dinero.format(Number(tienda.montoInicial))}</strong>
          </div>
          <div className="my-3.5 flex justify-between gap-2.5 text-sm text-[#526b85] [&_strong]:text-[#345473]">
            <span>Ingresos en efectivo</span>
            <strong>Bs {dinero.format(Number(tienda.ingresos))}</strong>
          </div>
          <div className="my-3.5 flex justify-between gap-2.5 text-sm text-[#526b85] [&_strong]:text-[#345473]">
            <span>Salidas en efectivo</span>
            <strong>Bs {dinero.format(Number(tienda.salidas))}</strong>
          </div>
          <div className="my-3.5 flex justify-between gap-2.5 text-sm text-[#526b85] [&_strong]:text-[#345473]">
            <span>Movimientos</span>
            <strong>{tienda.cantidad}</strong>
          </div>
          <div className="my-4 flex items-center justify-between gap-2.5 rounded-xl bg-hidro-marino p-4 text-sm text-white [&>strong]:text-xl [&>strong]:font-bold [&>strong]:text-white">
            <span>Efectivo esperado</span>
            <strong>Bs {dinero.format(esperado)}</strong>
          </div>
        </>
      ) : (
        <p className="mt-3! text-xs! leading-5 text-[#526b85]!">
          {tienda ? "Abre tu caja para registrar cobros." : "El resumen aparecerá aquí."}
        </p>
      )}
    </aside>
  );
}
