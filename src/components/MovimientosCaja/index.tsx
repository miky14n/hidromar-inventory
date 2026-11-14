"use client";
import { useCaja } from "@/lib/caja/contexto";

const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fecha = new Intl.DateTimeFormat("es-BO", { timeZone: "America/La_Paz", dateStyle: "medium", timeStyle: "short" });

export default function MovimientosCaja() {
  const { tienda } = useCaja();
  if (!tienda?.sesionId) return null;
  return (
    <section className="mb-5 mt-6 rounded-2xl border border-[#dce6f0] bg-hidro-superficie p-[25px] shadow-[0_8px_28px_#173c6810] max-[760px]:p-[21px] [&_p]:text-xs">
      <div className="mb-5 flex items-end justify-between gap-4 max-[760px]:items-start [&_h2]:mb-1 [&_h2]:mt-1.5 [&_h2]:text-[18px] [&_h2]:font-bold max-[760px]:[&_h2]:text-lg [&_p]:text-xs [&_p]:text-[#526b85]">
        <div>
          <span className="text-[9px] font-bold tracking-[.13em] text-[#8095ad]">MOVIMIENTOS</span>
          <h2>Tu caja abierta</h2>
          <p>Cobros asociados a esta sesión.</p>
        </div>
      </div>
      {tienda.movimientos.length === 0 ? (
        <p className="text-[13px] text-[#637b95]">Aún no hay movimientos.</p>
      ) : (
        tienda.movimientos.map((m) => (
          <article className="flex items-center justify-between gap-[18px] border-t border-[#edf2f7] py-4 text-xs max-[600px]:flex-col max-[600px]:items-start" key={m.id}>
            <div className="flex flex-col gap-1">
              <strong className="text-[#244a75]">{m.direccion === "in" ? "Ingreso" : "Salida"} · Operación #{m.operacion}</strong>
              <small className="block text-[#8192a5]">{fecha.format(new Date(m.fecha))}</small>
            </div>
            <strong className="text-[#244a75]">Bs {dinero.format(Number(m.monto))}</strong>
          </article>
        ))
      )}
    </section>
  );
}
