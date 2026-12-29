"use client";

import { useVenta } from "@/lib/ventas/contexto";

const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function DialogoVenta() {
  const { confirmando, metodo, total, pendiente, setConfirmando, guardar, setAviso, aviso } = useVenta();

  if (!confirmando) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4" onClick={() => setConfirmando(false)}>
      <div
        className="max-h-[calc(100dvh-2rem)] w-full max-w-[460px] overflow-y-auto overscroll-contain rounded-2xl bg-white p-7 text-center shadow-[0_20px_45px_#00000030] max-[480px]:p-5"
        role="dialog"
        aria-modal="true"
        aria-labelledby="venta-confirmacion"
        onClick={(event) => event.stopPropagation()}
      >
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#ebf3ff] text-xl font-bold text-[#0759bd]">✓</span>
        <h2 id="venta-confirmacion" className="mb-2 mt-3.5 text-xl font-bold">
          {metodo === "qr" ? "Simulación de cobro QR" : "Confirmar venta"}
        </h2>
        <p className="text-sm leading-6 text-[#526b85]">
          {metodo === "qr"
            ? "Esto es una simulación: no genera un QR bancario, no registra un cobro ni modifica el inventario."
            : "Se registrará el cobro en efectivo y se descontarán los productos de la tienda seleccionada."}
        </p>
        <p className="mt-2 text-xs font-semibold text-[#12396b]">
          Total estimado: <strong>Bs {dinero.format(total)}</strong>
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
          {metodo === "cash" ? (
            <button
              type="button"
              className="min-h-12 rounded-xl border-0 bg-hidro-azul px-[18px] py-[13px] text-sm font-bold text-white hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-hidro-azul disabled:opacity-50"
              disabled={pendiente}
              onClick={guardar}
            >
              {pendiente ? "Registrando…" : "Confirmar venta"}
            </button>
          ) : (
            <button
              type="button"
              className="min-h-12 rounded-xl border-0 bg-hidro-azul px-[18px] py-[13px] text-sm font-bold text-white hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-hidro-azul"
              onClick={() => {
                setConfirmando(false);
                setAviso("Simulación completada. No se registró ningún cobro ni venta.");
              }}
            >
              Completar simulación
            </button>
          )}
        </div>
        {aviso && <p role="status" className="mt-3 text-xs text-[#c82333]">{aviso}</p>}
      </div>
    </div>
  );
}
