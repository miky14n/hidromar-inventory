"use client";
import { useCaja } from "@/lib/caja/contexto";

const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function DialogoCierreCaja() {
  const { tienda, confirmando, setConfirmando, pendiente, esperado, conteo, cerrar } = useCaja();

  if (!confirmando || !tienda?.sesionId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4" onClick={() => setConfirmando(false)}>
      <div
        className="max-h-[calc(100dvh-2rem)] w-full max-w-[460px] overflow-y-auto overscroll-contain rounded-2xl bg-white p-7 text-center shadow-[0_20px_45px_#00000030] max-[480px]:p-5"
        role="dialog"
        aria-modal="true"
        aria-labelledby="caja-confirmacion"
        onClick={(event) => event.stopPropagation()}
      >
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#ebf3ff] text-xl font-bold text-[#0759bd]">✓</span>
        <h2 id="caja-confirmacion" className="mb-2 mt-3.5 text-xl font-bold">Confirmar cierre</h2>
        <p className="text-sm leading-6 text-[#526b85]">
          {tienda.nombre} · Efectivo esperado: <strong>Bs {dinero.format(esperado)}</strong>
        </p>
        <p className="mt-1 text-sm leading-6 text-[#526b85]">
          Efectivo contado: <strong>Bs {dinero.format(conteo ?? 0)}</strong>
        </p>
        <p className="mt-2 text-sm text-[#526b85]">
          La diferencia definitiva se calculará con los movimientos guardados al cerrar.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            className="rounded-[7px] border border-[#d6e2ed] bg-white px-4 py-3 text-xs font-bold text-[#556e88] hover:bg-[#f6f9fc]"
            disabled={pendiente}
            onClick={() => setConfirmando(false)}
          >
            Volver
          </button>
          <button
            type="button"
            className="min-h-12 rounded-xl border-0 bg-hidro-azul px-[18px] py-[13px] text-sm font-bold text-white hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-hidro-azul disabled:opacity-50"
            disabled={pendiente}
            onClick={cerrar}
          >
            {pendiente ? "Cerrando…" : "Confirmar cierre"}
          </button>
        </div>
      </div>
    </div>
  );
}
