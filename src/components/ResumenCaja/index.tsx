"use client";
import { useCaja } from "@/lib/caja/contexto";

const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fecha = new Intl.DateTimeFormat("es-BO", { timeZone: "America/La_Paz", dateStyle: "medium", timeStyle: "short" });

export default function ResumenCaja() {
  const { tienda, esperado } = useCaja();
  return (
    <aside className="mb-5 rounded-[14px] border border-[#e4ecef] bg-white p-6 shadow-[0_3px_12px_#183a4910] max-[760px]:p-5 max-[760px]:text-left [&_p]:text-xs">
      <span className="text-[9px] font-bold tracking-[.12em] text-[#7891ad]">ESTADO DE TU CAJA</span>
      <h2 className="my-[10px_20px] text-[17px] font-bold">
        {!tienda ? "Selecciona una tienda" : tienda.sesionId ? "Caja abierta" : "Caja cerrada"}
      </h2>
      {tienda?.sesionId ? (
        <>
          <p className="my-3 text-xs text-[#637b95]">Abierta el {fecha.format(new Date(tienda.apertura!))}</p>
          <div className="my-3.5 flex justify-between gap-2.5 text-xs text-[#7a8ea4] [&_strong]:text-[#345473]">
            <span>Monto inicial</span>
            <strong>Bs {dinero.format(Number(tienda.montoInicial))}</strong>
          </div>
          <div className="my-3.5 flex justify-between gap-2.5 text-xs text-[#7a8ea4] [&_strong]:text-[#345473]">
            <span>Ingresos en efectivo</span>
            <strong>Bs {dinero.format(Number(tienda.ingresos))}</strong>
          </div>
          <div className="my-3.5 flex justify-between gap-2.5 text-xs text-[#7a8ea4] [&_strong]:text-[#345473]">
            <span>Salidas en efectivo</span>
            <strong>Bs {dinero.format(Number(tienda.salidas))}</strong>
          </div>
          <div className="my-3.5 flex justify-between gap-2.5 text-xs text-[#7a8ea4] [&_strong]:text-[#345473]">
            <span>Movimientos</span>
            <strong>{tienda.cantidad}</strong>
          </div>
          <div className="my-3.5 flex items-center justify-between gap-2.5 border-t border-[#eaf0f6] pt-[18px] text-xs text-[#7a8ea4] [&>strong]:text-[21px] [&>strong]:font-bold [&>strong]:text-[#123a70]">
            <span>Efectivo esperado</span>
            <strong>Bs {dinero.format(esperado)}</strong>
          </div>
        </>
      ) : (
        <p className="mt-3! text-[10px]! leading-[1.5] text-[#8192a5]!">
          {tienda ? "Abre tu caja para registrar cobros." : "El resumen aparecerá aquí."}
        </p>
      )}
    </aside>
  );
}
