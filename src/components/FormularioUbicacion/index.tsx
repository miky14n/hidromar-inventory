"use client";
import { useActionState, type ReactNode } from "react";
import { registrarUbicacion } from "@/lib/api/ingresos";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-xs font-semibold text-[#40535f] [&_input]:h-[43px] [&_input]:w-full [&_input]:rounded-[7px] [&_input]:border [&_input]:border-[#dce6e9] [&_input]:bg-white [&_input]:px-[13px] [&_input]:font-normal [&_input]:text-[#243d48] [&_input]:outline-none [&_input::placeholder]:text-[#acbac0] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b] [&_input:focus-visible]:outline-3 [&_input:focus-visible]:outline-offset-2 [&_input:focus-visible]:outline-[#e51937] [&_select]:h-[43px] [&_select]:w-full [&_select]:rounded-[7px] [&_select]:border [&_select]:border-[#dce6e9] [&_select]:bg-white [&_select]:px-[13px] [&_select]:font-normal [&_select]:text-[#243d48] [&_select]:outline-none [&_select:focus]:border-[#0759bd] [&_select:focus]:shadow-[0_0_0_3px_#0759bd1b] [&_select:focus-visible]:outline-3 [&_select:focus-visible]:outline-offset-2 [&_select:focus-visible]:outline-[#e51937] [&_small]:text-[11px] [&_small]:font-normal [&_small]:text-[#99a9b0]">
      <span>{label}</span>
      {children}
    </label>
  );
}

export default function FormularioUbicacion() {
  const [estadoUbicacion, accionUbicacion, guardandoUbicacion] = useActionState(registrarUbicacion, { mensaje: "", ok: false });
  return (
    <details className="mb-4 rounded-xl border border-[#e4ecef] bg-white p-4 shadow-[0_3px_12px_#183a4910] [&_p]:text-xs">
      <summary className="cursor-pointer text-xs font-bold text-[#1a4370]">Registrar una tienda o almacén</summary>
      <form action={accionUbicacion} className="mt-4 grid grid-cols-2 gap-x-5 gap-y-[19px] max-[760px]:grid-cols-1">
        <Field label="Nombre *">
          <input name="nombre" required maxLength={150} placeholder="Ej. Tienda Central" />
        </Field>
        <Field label="Tipo *">
          <select name="tipo" required defaultValue="">
            <option value="">Selecciona el tipo</option>
            <option value="store">Tienda</option>
            <option value="warehouse">Almacén</option>
          </select>
        </Field>
        <div className="flex items-end">
          <button className="rounded-[7px] border-0 bg-[#0759bd] px-[18px] py-[13px] text-xs font-bold text-white hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51937] disabled:opacity-50" disabled={guardandoUbicacion}>
            {guardandoUbicacion ? "Guardando…" : "Guardar ubicación"}
          </button>
        </div>
        {estadoUbicacion.mensaje && (
          <p className={`col-span-2 text-xs ${estadoUbicacion.ok ? "text-[#1e7e34]" : "text-[#c82333]"}`} role="status">
            {estadoUbicacion.mensaje}
          </p>
        )}
      </form>
    </details>
  );
}
