"use client";
import { useCaja } from "@/lib/caja/contexto";

const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function ControlCaja() {
  const { tiendas, tiendaId, tienda, inicial, setInicial, contado, setContado, mensaje, setConfirmando, pendiente, esperado, conteo, cambiarTienda, abrir } = useCaja();

  return (
    <section className="mb-5 rounded-2xl border border-[#dce6f0] bg-hidro-superficie p-7 shadow-[0_8px_28px_#173c6810] max-[760px]:p-5 [&_p]:text-xs">
      <div>
        <div className="mb-[22px] flex items-center gap-3.5 [&_h2]:m-0 [&_h2]:text-lg [&_h2]:font-bold [&_p]:m-0 [&_p]:text-xs [&_p]:text-[#526b85]">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#ffeaed] text-sm font-bold text-hidro-rojo">01</div>
          <div>
            <h2>Selecciona una tienda</h2>
            <p>Consulta el estado de su caja.</p>
          </div>
        </div>
        <label className="flex flex-col gap-2 text-sm font-semibold text-[#294968] [&_select]:h-12 [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-xl [&_select]:border [&_select]:border-[#bfcfdf] [&_select]:bg-white [&_select]:px-3 [&_select]:text-base [&_select]:text-hidro-texto [&_select:focus]:outline-2 [&_select:focus]:outline-offset-2 [&_select:focus]:outline-hidro-azul">
          <span>Tienda</span>
          <select value={tiendaId} onChange={(e) => cambiarTienda(e.target.value)}>
            <option value="">Selecciona una tienda</option>
            {tiendas.map((t) => (
              <option key={t.id} value={t.id}>{t.nombre}</option>
            ))}
          </select>
        </label>

        {tienda && !tienda.sesionId && (
          <div className="mt-7 border-t border-[#eaf0f6] pt-[22px]">
            <div className="mb-[22px] flex items-center gap-3.5 [&_h2]:m-0 [&_h2]:text-lg [&_h2]:font-bold [&_p]:m-0 [&_p]:text-xs [&_p]:text-[#526b85]">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#ffeaed] text-sm font-bold text-hidro-rojo">02</div>
              <div>
                <h2>Abrir caja</h2>
                <p>Registra el efectivo disponible al comenzar.</p>
              </div>
            </div>
            <label className="flex flex-col gap-2 text-sm font-semibold text-[#294968] [&_input]:h-12 [&_input]:w-full [&_input]:min-w-0 [&_input]:rounded-xl [&_input]:border [&_input]:border-[#bfcfdf] [&_input]:bg-white [&_input]:px-3 [&_input]:text-base [&_input]:text-hidro-texto [&_input:focus]:outline-2 [&_input:focus]:outline-offset-2 [&_input:focus]:outline-hidro-azul">
              <span>Monto inicial (Bs)</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={inicial}
                onChange={(e) => setInicial(e.target.value)}
                placeholder="0,00"
              />
            </label>
            <button
              type="button"
              className="mt-4 rounded-[7px] border-0 bg-hidro-rojo px-[18px] py-[13px] text-sm font-bold text-white hover:bg-hidro-rojo-oscuro focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51937] disabled:opacity-50"
              disabled={pendiente || inicial.trim() === ""}
              onClick={abrir}
            >
              {pendiente ? "Abriendo…" : "Abrir caja"}
            </button>
          </div>
        )}

        {tienda?.sesionId && (
          <div className="mt-7 border-t border-[#eaf0f6] pt-[22px]">
            <div className="mb-[22px] flex items-center gap-3.5 [&_h2]:m-0 [&_h2]:text-lg [&_h2]:font-bold [&_p]:m-0 [&_p]:text-xs [&_p]:text-[#526b85]">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#ffeaed] text-sm font-bold text-hidro-rojo">02</div>
              <div>
                <h2>Cerrar caja</h2>
                <p>Cuenta el efectivo y registra el monto encontrado.</p>
              </div>
            </div>
            <label className="flex flex-col gap-2 text-sm font-semibold text-[#294968] [&_input]:h-12 [&_input]:w-full [&_input]:min-w-0 [&_input]:rounded-xl [&_input]:border [&_input]:border-[#bfcfdf] [&_input]:bg-white [&_input]:px-3 [&_input]:text-base [&_input]:text-hidro-texto [&_input:focus]:outline-2 [&_input:focus]:outline-offset-2 [&_input:focus]:outline-hidro-azul">
              <span>Efectivo contado (Bs)</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={contado}
                onChange={(e) => setContado(e.target.value)}
                placeholder="0,00"
              />
            </label>
            {conteo !== null && (
              <p className="my-3 text-xs text-[#637b95]">
                Diferencia estimada: <strong className="text-[#244a75]">Bs {dinero.format(conteo - esperado)}</strong>
              </p>
            )}
            <button
              type="button"
              className="mt-4 rounded-[7px] border-0 bg-hidro-rojo px-[18px] py-[13px] text-sm font-bold text-white hover:bg-hidro-rojo-oscuro focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51937] disabled:opacity-50"
              disabled={pendiente || conteo === null}
              onClick={() => setConfirmando(true)}
            >
              Revisar cierre
            </button>
          </div>
        )}

        {mensaje && <p className="mt-3 text-xs text-[#1e7e34]" role="status">{mensaje}</p>}
      </div>
    </section>
  );
}
