"use client";
import { useActionState, type ReactNode } from "react";
import { registrarUbicacion } from "@/lib/api/ingresos";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-sm font-semibold text-hidro-texto [&_input]:h-12 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-[#cbdbe9] [&_input]:bg-white [&_input]:px-[13px] [&_input]:text-base [&_input]:font-normal [&_input]:text-[#243d48] [&_input]:outline-none [&_input::placeholder]:text-[#71869a] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b] [&_input:focus-visible]:outline-3 [&_input:focus-visible]:outline-offset-2 [&_input:focus-visible]:outline-[#e51937] [&_select]:h-12 [&_select]:w-full [&_select]:rounded-xl [&_select]:border [&_select]:border-[#cbdbe9] [&_select]:bg-white [&_select]:px-[13px] [&_select]:text-base [&_select]:font-normal [&_select]:text-[#243d48] [&_select]:outline-none [&_select:focus]:border-[#0759bd] [&_select:focus]:shadow-[0_0_0_3px_#0759bd1b] [&_select:focus-visible]:outline-3 [&_select:focus-visible]:outline-offset-2 [&_select:focus-visible]:outline-[#e51937] [&_small]:text-xs [&_small]:font-normal [&_small]:leading-5 [&_small]:text-[#526b85]">
      <span>{label}</span>
      {children}
    </label>
  );
}

export default function FormularioUbicacion() {
  const [estadoUbicacion, accionUbicacion, guardandoUbicacion] = useActionState(registrarUbicacion, { mensaje: "", ok: false });
  return (
    <details className="mb-4 rounded-[20px] border border-[#dce6f0] bg-white p-4 shadow-[0_8px_24px_#183c5b0b] [&_p]:text-xs">
      <summary className="cursor-pointer rounded-lg py-2 text-base font-bold text-hidro-texto focus-visible:outline-2 focus-visible:outline-hidro-azul">Registrar una tienda o almacén</summary>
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
          <button className="min-h-12 rounded-xl border-0 bg-hidro-rojo px-5 py-3 text-sm font-bold text-white hover:bg-hidro-rojo-oscuro max-[760px]:w-full focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-hidro-azul disabled:opacity-50" disabled={guardandoUbicacion}>
            {guardandoUbicacion ? "Guardando…" : "Guardar ubicación"}
          </button>
        </div>
        {estadoUbicacion.mensaje && (
          <p className={`col-span-2 text-sm max-[760px]:col-span-1 ${estadoUbicacion.ok ? "text-[#1e7e34]" : "text-[#c82333]"}`} role="status">
            {estadoUbicacion.mensaje}
          </p>
        )}
      </form>
    </details>
  );
}
