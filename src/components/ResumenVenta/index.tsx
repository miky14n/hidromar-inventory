"use client";

import { useVenta } from "@/lib/ventas/contexto";

const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function ResumenVenta() {
  const { tiendas, tienda, lineas, metodo, setMetodo, total, pendiente, cajaAbierta, setAviso, setConfirmando, aviso } = useVenta();

  return (
    <aside className="mb-5 rounded-2xl border border-[#dce6f0] bg-hidro-superficie p-6 shadow-[0_8px_28px_#173c6810] max-[760px]:p-5 max-[760px]:text-left [&_p]:text-xs">
      <span className="text-xs font-bold tracking-[.12em] text-hidro-rojo">RESUMEN DE VENTA</span>
      <h2 className="my-[10px_20px] text-[17px] font-bold">Confirma el cobro</h2>
      <div className="my-3.5 flex justify-between gap-2.5 text-sm text-[#526b85] [&_strong]:text-[#345473]">
        <span>Tienda</span>
        <strong>{tiendas.find((u) => u.id === tienda)?.nombre ?? "Sin seleccionar"}</strong>
      </div>
      <div className="my-3.5 flex justify-between gap-2.5 text-sm text-[#526b85] [&_strong]:text-[#345473]">
        <span>Productos</span>
        <strong>{lineas.length}</strong>
      </div>
      <label className="my-3.5 flex flex-col gap-2 text-sm font-semibold text-[#294968] [&_select]:h-12 [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-xl [&_select]:border [&_select]:border-[#bfcfdf] [&_select]:bg-white [&_select]:px-3 [&_select]:text-base [&_select]:text-hidro-texto [&_select:focus]:outline-2 [&_select:focus]:outline-offset-2 [&_select:focus]:outline-hidro-azul">
        <span>Medio de pago</span>
        <select value={metodo} onChange={(e) => setMetodo(e.target.value as "cash" | "qr")}>
          <option value="cash">Efectivo</option>
          <option value="qr">QR · simulación</option>
        </select>
      </label>
      <div className="my-4 flex items-center justify-between gap-2.5 rounded-xl bg-hidro-marino p-4 text-sm text-white [&_small]:mt-1 [&_small]:block [&_small]:text-xs [&_small]:text-[#c4d7ed] [&>strong]:text-2xl [&>strong]:font-bold [&>strong]:text-white">
        <span>Total estimado <small>Bolivianos</small></span>
        <strong>Bs {dinero.format(total)}</strong>
      </div>
      <p className="mt-3! text-xs! leading-5 text-[#526b85]!">Para vender en efectivo abre tu caja en esta tienda. El QR es una simulación sin conexión bancaria.</p>
      <button
        type="button"
        className="mt-2 w-full min-h-12 rounded-xl border-0 bg-hidro-rojo px-[18px] py-[13px] text-sm font-bold text-white hover:bg-hidro-rojo-oscuro focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51937] disabled:opacity-50 [&_span]:ml-3.5"
        disabled={!tienda || !lineas.length || pendiente || (metodo === "cash" && !cajaAbierta)}
        onClick={() => {
          setAviso("");
          setConfirmando(true);
        }}
      >
        Revisar venta →
      </button>
      {aviso && <p role="status" className="mt-3 text-xs text-[#c82333]">{aviso}</p>}
    </aside>
  );
}
