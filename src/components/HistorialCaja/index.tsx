import type { CierreCaja } from "@/lib/tipos/caja";

const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fecha = new Intl.DateTimeFormat("es-BO", { timeZone: "America/La_Paz", dateStyle: "medium", timeStyle: "short" });

export default function HistorialCaja({ historial }: { historial: CierreCaja[] }) {
  return (
    <section className="mb-5 mt-6 rounded-2xl border border-[#dce6f0] bg-hidro-superficie p-[25px] shadow-[0_8px_28px_#173c6810] max-[760px]:p-[21px] [&_p]:text-xs">
      <div className="mb-5 flex items-end justify-between gap-4 max-[760px]:items-start [&_h2]:mb-1 [&_h2]:mt-1.5 [&_h2]:text-[18px] [&_h2]:font-bold max-[760px]:[&_h2]:text-lg [&_p]:text-xs [&_p]:text-[#526b85]">
        <div>
          <span className="text-[9px] font-bold tracking-[.13em] text-[#8095ad]">HISTORIAL</span>
          <h2>Últimos cierres</h2>
          <p>Consulta los montos contados y sus diferencias.</p>
        </div>
      </div>
      {historial.length === 0 ? (
        <p className="text-[13px] text-[#637b95]">No hay cierres registrados.</p>
      ) : (
        historial.map((h) => {
          const calculado = Number(h.inicial) + Number(h.ingresos) - Number(h.salidas);
          return (
            <article className="flex items-center justify-between gap-[18px] border-t border-[#edf2f7] py-4 text-xs max-[600px]:flex-col max-[600px]:items-start" key={h.id}>
              <div className="flex flex-col gap-1">
                <strong className="text-[#244a75]">{h.tienda}</strong>
                <small className="block text-[#8192a5]">Cierre #{h.id} · Usuario #{h.responsable} · {fecha.format(new Date(h.cierre))}</small>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-[#536c86]">
                <span>Esperado: Bs {dinero.format(calculado)}</span>
                <span>Contado: Bs {dinero.format(Number(h.contado))}</span>
                <strong className="text-[#244a75]">Diferencia: Bs {dinero.format(Number(h.contado) - calculado)}</strong>
              </div>
            </article>
          );
        })
      )}
    </section>
  );
}
