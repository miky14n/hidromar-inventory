"use client";

import { useVenta } from "@/lib/ventas/contexto";

const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function ResumenVenta() {
  const { tiendas, tienda, lineas, metodo, setMetodo, total, pendiente, cajaAbierta, setAviso, setConfirmando, aviso } = useVenta();

  return (
    <aside className="mb-5 rounded-[14px] border border-[#e4ecef] bg-white p-6 shadow-[0_3px_12px_#183a4910] max-[760px]:p-5 max-[760px]:text-left [&_p]:text-xs">
      <span className="text-[9px] font-bold tracking-[.12em] text-[#7891ad]">RESUMEN DE VENTA</span>
      <h2 className="my-[10px_20px] text-[17px] font-bold">Confirma el cobro</h2>
      <div className="my-3.5 flex justify-between gap-2.5 text-xs text-[#7a8ea4] [&_strong]:text-[#345473]">
        <span>Tienda</span>
        <strong>{tiendas.find((u) => u.id === tienda)?.nombre ?? "Sin seleccionar"}</strong>
      </div>
      <div className="my-3.5 flex justify-between gap-2.5 text-xs text-[#7a8ea4] [&_strong]:text-[#345473]">
        <span>Productos</span>
        <strong>{lineas.length}</strong>
      </div>
      <label className="my-3.5 flex flex-col gap-2 text-xs font-bold text-[#405977] [&_select]:h-[45px] [&_select]:w-full [&_select]:min-w-0 [&_select]:rounded-lg [&_select]:border [&_select]:border-[#dce7f2] [&_select]:bg-white [&_select]:px-3 [&_select]:text-xs [&_select]:text-[#304d6b] [&_select:focus]:outline-2 [&_select:focus]:outline-offset-2 [&_select:focus]:outline-[#0759bd]">
        <span>Medio de pago</span>
        <select value={metodo} onChange={(e) => setMetodo(e.target.value as "cash" | "qr")}>
          <option value="cash">Efectivo</option>
          <option value="qr">QR · simulación</option>
        </select>
      </label>
      <div className="my-3.5 flex items-center justify-between gap-2.5 border-t border-[#eaf0f6] pt-[18px] text-xs text-[#7a8ea4] [&_small]:mt-1 [&_small]:block [&_small]:text-[10px] [&>strong]:text-[21px] [&>strong]:font-bold [&>strong]:text-[#123a70]">
        <span>Total estimado <small>Bolivianos</small></span>
        <strong>Bs {dinero.format(total)}</strong>
      </div>
      <p className="mt-3! text-[10px]! leading-[1.5] text-[#8192a5]!">Para vender en efectivo abre tu caja en esta tienda. El QR es una simulación sin conexión bancaria.</p>
      <button
        type="button"
        className="mt-2 w-full rounded-[7px] border-0 bg-[#0759bd] px-[18px] py-[13px] text-xs font-bold text-white hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51937] disabled:opacity-50 [&_span]:ml-3.5"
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
