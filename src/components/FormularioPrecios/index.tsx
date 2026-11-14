"use client";
import { useActionState } from "react";
import type { Producto } from "@/lib/tipos/inventario";
import { actualizarPrecios } from "@/lib/api/productos";

export default function FormularioPrecios({ productos: productosDb }: { productos: Producto[] }) {
  const [resultado, accion, guardando] = useActionState(actualizarPrecios, { ok: false, mensaje: "" });
  return (
    <details className="mb-4 rounded-xl border border-[#e4ecef] bg-white p-4 shadow-[0_3px_12px_#183a4910] [&_p]:text-xs">
      <summary className="cursor-pointer text-xs font-bold text-[#1a4370]">Actualizar precios de venta</summary>
      <form action={accion} className="mt-4 grid grid-cols-2 gap-x-5 gap-y-[19px] max-[760px]:grid-cols-1">
        <label className="flex flex-col gap-2 text-xs font-semibold text-[#40535f] [&_select]:h-[43px] [&_select]:w-full [&_select]:rounded-[7px] [&_select]:border [&_select]:border-[#dce6e9] [&_select]:bg-white [&_select]:px-[13px] [&_select]:font-normal [&_select]:text-[#243d48] [&_select]:outline-none [&_select:focus]:border-[#0759bd] [&_select:focus]:shadow-[0_0_0_3px_#0759bd1b] [&_select:focus-visible]:outline-3 [&_select:focus-visible]:outline-offset-2 [&_select:focus-visible]:outline-[#e51937] [&_small]:text-[11px] [&_small]:font-normal [&_small]:text-[#99a9b0]">
          <span>Producto</span>
          <select name="producto_id" required defaultValue="">
            <option value="">Selecciona un producto</option>
            {productosDb.filter((p) => p.activo).map((p) => (
              <option key={p.id} value={p.id}>{p.codigo} · {p.nombre} · {p.detalle}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-xs font-semibold text-[#40535f] [&_input]:h-[43px] [&_input]:w-full [&_input]:rounded-[7px] [&_input]:border [&_input]:border-[#dce6e9] [&_input]:bg-white [&_input]:px-[13px] [&_input]:font-normal [&_input]:text-[#243d48] [&_input]:outline-none [&_input::placeholder]:text-[#acbac0] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b] [&_input:focus-visible]:outline-3 [&_input:focus-visible]:outline-offset-2 [&_input:focus-visible]:outline-[#e51937] [&_small]:text-[11px] [&_small]:font-normal [&_small]:text-[#99a9b0]">
          <span>Precio público (Bs)</span>
          <input name="public" type="number" min="0" step="0.0001" placeholder="0.00" />
        </label>
        <label className="flex flex-col gap-2 text-xs font-semibold text-[#40535f] [&_input]:h-[43px] [&_input]:w-full [&_input]:rounded-[7px] [&_input]:border [&_input]:border-[#dce6e9] [&_input]:bg-white [&_input]:px-[13px] [&_input]:font-normal [&_input]:text-[#243d48] [&_input]:outline-none [&_input::placeholder]:text-[#acbac0] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b] [&_input:focus-visible]:outline-3 [&_input:focus-visible]:outline-offset-2 [&_input:focus-visible]:outline-[#e51937] [&_small]:text-[11px] [&_small]:font-normal [&_small]:text-[#99a9b0]">
          <span>Precio mayorista (Bs)</span>
          <input name="wholesale" type="number" min="0" step="0.0001" placeholder="0.00" />
        </label>
        <div className="flex items-end">
          <button type="submit" className="rounded-[7px] border-0 bg-[#0759bd] px-[18px] py-[13px] text-xs font-bold text-white hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51937] disabled:opacity-50" disabled={guardando}>
            {guardando ? "Guardando…" : "Guardar precios"}
          </button>
        </div>
        {resultado.mensaje && (
          <p className={`col-span-2 text-xs ${resultado.ok ? "text-[#1e7e34]" : "text-[#c82333]"}`} role="status">
            {resultado.mensaje}
          </p>
        )}
      </form>
    </details>
  );
}
