"use client";

import { useActionState, useState, type ReactNode } from "react";
import type { Producto, Ubicacion } from "@/lib/tipos/inventario";
import { registrarIngreso } from "@/lib/api/ingresos";

type Mode = "nuevo" | "existente";

function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label className="flex flex-col gap-2 text-xs font-semibold text-[#40535f] [&_input]:h-[43px] [&_input]:w-full [&_input]:rounded-[7px] [&_input]:border [&_input]:border-[#dce6e9] [&_input]:bg-white [&_input]:px-[13px] [&_input]:font-normal [&_input]:text-[#243d48] [&_input]:outline-none [&_input::placeholder]:text-[#acbac0] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b] [&_input:focus-visible]:outline-3 [&_input:focus-visible]:outline-offset-2 [&_input:focus-visible]:outline-[#e51937] [&_select]:h-[43px] [&_select]:w-full [&_select]:rounded-[7px] [&_select]:border [&_select]:border-[#dce6e9] [&_select]:bg-white [&_select]:px-[13px] [&_select]:font-normal [&_select]:text-[#243d48] [&_select]:outline-none [&_select:focus]:border-[#0759bd] [&_select:focus]:shadow-[0_0_0_3px_#0759bd1b] [&_select:focus-visible]:outline-3 [&_select:focus-visible]:outline-offset-2 [&_select:focus-visible]:outline-[#e51937] [&_small]:text-[11px] [&_small]:font-normal [&_small]:text-[#99a9b0]">
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}

export default function RegistroMercaderia({
  codigoSugerido = null,
  productos,
  ubicaciones,
}: {
  codigoSugerido?: string | null;
  productos: Producto[];
  ubicaciones: Ubicacion[];
}) {
  const [mode, setMode] = useState<Mode>("nuevo");
  const [estado, accion, pendiente] = useActionState(registrarIngreso, {
    mensaje: "",
    ok: false,
  });

  return (
    <>
      <section className="mb-5 rounded-xl border border-[#e4ecef] bg-white px-7 py-[25px] shadow-[0_3px_12px_#183a4910] max-[760px]:p-[21px] [&_p]:text-xs">
        <div className="mb-5 flex items-start justify-between gap-[15px] [&_h2]:m-0 [&_h2]:mb-1 [&_h2]:text-base [&_h2]:font-bold [&_h2]:tracking-[-.01em] [&_p]:text-xs [&_p]:text-[#687b92]">
          <div>
            <h2>¿Qué deseas registrar?</h2>
            <p>Selecciona una opción para continuar.</p>
          </div>
          <span className="text-[10px] font-bold tracking-[.11em] text-[#a4b3ba]">01 / INGRESO</span>
        </div>
        <div className="grid grid-cols-2 gap-4 max-[760px]:grid-cols-1">
          <button
            type="button"
            className={`flex items-center gap-3.5 rounded-[10px] border p-4 text-left transition-all hover:border-[#0759bd] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51937] ${mode === "nuevo" ? "border-[#0759bd] bg-[#f0f6ff] shadow-[0_0_0_1px_#0759bd]" : "border-[#dce6e9] bg-white"}`}
            onClick={() => setMode("nuevo")}
            aria-pressed={mode === "nuevo"}
          >
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg text-lg font-bold ${mode === "nuevo" ? "bg-[#0759bd] text-white" : "bg-[#f0f4f7] text-[#4a6375]"}`}>＋</span>
            <span>
              <strong className="block text-[13px] font-bold text-[#1f384c]">Nuevo producto</strong>
              <small className="mt-1 block text-[11px] text-[#718595]">
                Agrega un producto al catálogo e ingresa su stock inicial.
              </small>
            </span>
            <span className={`ml-auto h-4 w-4 shrink-0 rounded-full border bg-white ${mode === "nuevo" ? "border-4 border-[#0759bd]" : "border-[#c4d2d7]"}`} />
          </button>
          <button
            type="button"
            className={`flex items-center gap-3.5 rounded-[10px] border p-4 text-left transition-all hover:border-[#0759bd] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51937] ${mode === "existente" ? "border-[#0759bd] bg-[#f0f6ff] shadow-[0_0_0_1px_#0759bd]" : "border-[#dce6e9] bg-white"}`}
            onClick={() => setMode("existente")}
            aria-pressed={mode === "existente"}
          >
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg text-lg font-bold ${mode === "existente" ? "bg-[#0759bd] text-white" : "bg-[#f0f4f7] text-[#4a6375]"}`}>▤</span>
            <span>
              <strong className="block text-[13px] font-bold text-[#1f384c]">Producto existente</strong>
              <small className="mt-1 block text-[11px] text-[#718595]">
                Registra la llegada de más unidades de un producto.
              </small>
            </span>
            <span className={`ml-auto h-4 w-4 shrink-0 rounded-full border bg-white ${mode === "existente" ? "border-4 border-[#0759bd]" : "border-[#c4d2d7]"}`} />
          </button>
        </div>
      </section>

      <form className="mb-5 rounded-xl border border-[#e4ecef] bg-white px-7 py-[25px] shadow-[0_3px_12px_#183a4910] max-[760px]:p-[21px] [&_p]:text-xs" action={accion} key={mode}>
        <input type="hidden" name="mode" value={mode} />
        <div className="mb-5 flex items-center gap-3.5 [&_h2]:m-0 [&_h2]:text-base [&_h2]:font-bold [&_p]:m-0 [&_p]:text-xs [&_p]:text-[#687b92]">
          <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e2f0ff] text-xs font-bold text-[#0759bd]">01</div>
          <div>
            <h2>
              {mode === "nuevo"
                ? "Datos del producto"
                : "Seleccionar producto"}
            </h2>
            <p>
              {mode === "nuevo"
                ? "Completa la información para agregarlo al catálogo."
                : "Busca el producto al que deseas agregar existencias."}
            </p>
          </div>
        </div>
        {mode === "nuevo" ? (
          <div className="grid grid-cols-2 gap-x-5 gap-y-[19px] max-[760px]:grid-cols-1">
            <Field label="Nombre del producto *">
              <input
                name="name"
                required
                placeholder="Ej. Bomba de agua 1 HP"
              />
            </Field>
            <Field
              label="Código comercial *"
              hint={
                codigoSugerido
                  ? "Código sugerido según el mayor existente. Puedes modificarlo."
                  : "Aún no hay códigos numéricos: ingresa el primero."
              }
            >
              <input
                name="commercial_code"
                required
                defaultValue={codigoSugerido ?? ""}
                placeholder="Ingresa el código"
              />
            </Field>
            <Field label="Familia *">
              <input name="family" required placeholder="Ej. Bombas" />
            </Field>
            <Field label="Grupo *">
              <input
                name="product_group"
                required
                placeholder="Ej. Bombas de agua"
              />
            </Field>
            <Field label="Subgrupo *">
              <input
                name="subgroup"
                required
                placeholder="Ej. Centrífugas"
              />
            </Field>
            <Field label="Unidad base *">
              <input name="base_unit" required placeholder="Ej. Pieza" />
            </Field>
            <Field label="Medida">
              <input name="size_text" placeholder="Ej. 1/2 pulgadas" />
            </Field>
          </div>
        ) : (
          <Field label="Producto *">
            <select name="product_id" required defaultValue="">
              <option value="">Selecciona un producto</option>
              {productos
                .filter((p) => p.activo)
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.codigo} · {p.nombre} · {p.detalle}
                  </option>
                ))}
            </select>
          </Field>
        )}

        <div className="my-6 border-t border-[#edf1f3]" />

        <div className="mb-5 flex items-center gap-3.5 [&_h2]:m-0 [&_h2]:text-base [&_h2]:font-bold [&_p]:m-0 [&_p]:text-xs [&_p]:text-[#687b92]">
          <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e2f0ff] text-xs font-bold text-[#0759bd]">02</div>
          <div>
            <h2>
              {mode === "nuevo" ? "Ingreso inicial" : "Detalle del ingreso"}
            </h2>
            <p>Indica la cantidad y el destino de la mercadería.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-5 gap-y-[19px] max-[760px]:grid-cols-1">
          <Field label="Cantidad *">
            <input
              name="quantity_base"
              type="number"
              min="0.0001"
              step="0.0001"
              required
              placeholder="0"
            />
          </Field>
          <Field label="Tienda o almacén de destino *">
            <select name="location_id" required defaultValue="">
              <option value="">Selecciona ubicación</option>
              {ubicaciones.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.nombre}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Costo por unidad base (Bs) *">
            <input
              name="unit_cost_base"
              type="number"
              min="0"
              step="0.0001"
              required
              placeholder="0,00"
            />
          </Field>
          <Field
            label="Precio de almacén por unidad base (Bs)"
            hint="Opcional; si se indica, actualiza el precio vigente."
          >
            <input
              name="warehouse_price"
              type="number"
              min="0"
              step="0.0001"
              placeholder="0,00"
            />
          </Field>
          <Field label="Referencia">
            <input
              name="reference"
              placeholder="Ej. Número de comprobante"
            />
          </Field>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-[19px] max-[760px]:grid-cols-1">
          <Field
            label="Precio público por unidad (Bs)"
            hint="Opcional; actualiza el precio de venta vigente."
          >
            <input
              name="public_price"
              type="number"
              min="0"
              step="0.0001"
              placeholder="0,00"
            />
          </Field>
          <Field
            label="Precio mayorista por unidad (Bs)"
            hint="Opcional; actualiza el precio mayorista vigente."
          >
            <input
              name="wholesale_price"
              type="number"
              min="0"
              step="0.0001"
              placeholder="0,00"
            />
          </Field>
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-[#edf1f3] pt-5 text-[11px] text-[#95a5ac] max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-3">
          <span>* Campos obligatorios</span>
          <button
            className="rounded-[7px] border-0 bg-[#0759bd] px-[18px] py-[13px] text-xs font-bold text-white hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#e51937] disabled:opacity-50 [&_span]:ml-[15px]"
            type="submit"
            disabled={pendiente || ubicaciones.length === 0}
          >
            {pendiente ? "Guardando…" : "Registrar ingreso"} <span>→</span>
          </button>
        </div>
        {estado.mensaje && (
          <p className={`mt-3.5 rounded-lg p-3 text-xs leading-normal ${estado.ok ? "bg-[#eaf8f0] text-[#176441]" : "bg-[#fff0f2] text-[#a32c3f]"}`} role="status">
            {estado.mensaje}
          </p>
        )}
      </form>
    </>
  );
}
