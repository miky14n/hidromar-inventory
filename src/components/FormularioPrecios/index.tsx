"use client";
import { useActionState } from "react";
import type { Producto } from "@/lib/tipos/inventario";
import { actualizarPrecios } from "@/lib/api/productos";

export default function FormularioPrecios({ productos: productosDb }: { productos: Producto[] }) {
  const [resultado, accion, guardando] = useActionState(actualizarPrecios, { ok: false, mensaje: "" });
  return (
    <details className="mb-4 rounded-[20px] border border-[#dce6f0] bg-white p-4 shadow-[0_8px_24px_#183c5b0b] [&_p]:text-xs">
      <summary className="cursor-pointer rounded-lg py-2 text-base font-bold text-hidro-texto focus-visible:outline-2 focus-visible:outline-hidro-azul">Actualizar precios de venta</summary>
      <form action={accion} className="mt-4 grid grid-cols-2 gap-x-5 gap-y-[19px] max-[760px]:grid-cols-1">
        <label className="flex flex-col gap-2 text-sm font-semibold text-hidro-texto [&_select]:h-12 [&_select]:w-full [&_select]:rounded-xl [&_select]:border [&_select]:border-[#cbdbe9] [&_select]:bg-white [&_select]:px-[13px] [&_select]:text-base [&_select]:font-normal [&_select]:text-[#243d48] [&_select]:outline-none [&_select:focus]:border-[#0759bd] [&_select:focus]:shadow-[0_0_0_3px_#0759bd1b] [&_select:focus-visible]:outline-3 [&_select:focus-visible]:outline-offset-2 [&_select:focus-visible]:outline-[#e51937] [&_small]:text-xs [&_small]:font-normal [&_small]:leading-5 [&_small]:text-[#526b85]">
          <span>Producto</span>
          <select name="producto_id" required defaultValue="">
            <option value="">Selecciona un producto</option>
            {productosDb.filter((p) => p.activo).map((p) => (
              <option key={p.id} value={p.id}>{p.codigo} · {p.nombre} · {p.detalle}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-hidro-texto [&_input]:h-12 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-[#cbdbe9] [&_input]:bg-white [&_input]:px-[13px] [&_input]:text-base [&_input]:font-normal [&_input]:text-[#243d48] [&_input]:outline-none [&_input::placeholder]:text-[#71869a] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b] [&_input:focus-visible]:outline-3 [&_input:focus-visible]:outline-offset-2 [&_input:focus-visible]:outline-[#e51937] [&_small]:text-xs [&_small]:font-normal [&_small]:leading-5 [&_small]:text-[#526b85]">
          <span>Precio público (Bs)</span>
          <input name="public" type="number" min="0" step="0.0001" placeholder="0.00" />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-hidro-texto [&_input]:h-12 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-[#cbdbe9] [&_input]:bg-white [&_input]:px-[13px] [&_input]:text-base [&_input]:font-normal [&_input]:text-[#243d48] [&_input]:outline-none [&_input::placeholder]:text-[#71869a] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b] [&_input:focus-visible]:outline-3 [&_input:focus-visible]:outline-offset-2 [&_input:focus-visible]:outline-[#e51937] [&_small]:text-xs [&_small]:font-normal [&_small]:leading-5 [&_small]:text-[#526b85]">
          <span>Precio mayorista (Bs)</span>
          <input name="wholesale" type="number" min="0" step="0.0001" placeholder="0.00" />
        </label>
        <div className="flex items-end">
          <button type="submit" className="min-h-12 rounded-xl border-0 bg-hidro-rojo px-5 py-3 text-sm font-bold text-white hover:bg-hidro-rojo-oscuro max-[760px]:w-full focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-hidro-azul disabled:opacity-50" disabled={guardando}>
            {guardando ? "Guardando…" : "Guardar precios"}
          </button>
        </div>
        {resultado.mensaje && (
          <p className={`col-span-2 text-sm max-[760px]:col-span-1 ${resultado.ok ? "text-[#1e7e34]" : "text-[#c82333]"}`} role="status">
            {resultado.mensaje}
          </p>
        )}
      </form>
    </details>
  );
}
