"use client";

import { useActionState, useEffect, useState, type ReactNode } from "react";
import type { Producto, Ubicacion } from "@/lib/tipos/inventario";
import type { PrecioIngreso } from "@/lib/tipos/respuestas";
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
    <label className="flex flex-col gap-2 text-sm font-semibold text-hidro-texto [&_input]:h-12 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-[#cbdbe9] [&_input]:bg-white [&_input]:px-[13px] [&_input]:text-base [&_input]:font-normal [&_input]:text-[#243d48] [&_input]:outline-none [&_input::placeholder]:text-[#71869a] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b] [&_input:focus-visible]:outline-3 [&_input:focus-visible]:outline-offset-2 [&_input:focus-visible]:outline-[#e51937] [&_select]:h-12 [&_select]:w-full [&_select]:rounded-xl [&_select]:border [&_select]:border-[#cbdbe9] [&_select]:bg-white [&_select]:px-[13px] [&_select]:text-base [&_select]:font-normal [&_select]:text-[#243d48] [&_select]:outline-none [&_select:focus]:border-[#0759bd] [&_select:focus]:shadow-[0_0_0_3px_#0759bd1b] [&_select:focus-visible]:outline-3 [&_select:focus-visible]:outline-offset-2 [&_select:focus-visible]:outline-[#e51937] [&_small]:text-xs [&_small]:font-normal [&_small]:leading-5 [&_small]:text-[#526b85]">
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
  precios,
}: {
  codigoSugerido?: string | null;
  productos: Producto[];
  ubicaciones: Ubicacion[];
  precios: PrecioIngreso[];
}) {
  const [mode, setMode] = useState<Mode>("nuevo");
  const [busquedaProducto, setBusquedaProducto] = useState("");
  const [busquedaAplicada, setBusquedaAplicada] = useState("");
  const [productoSeleccionado, setProductoSeleccionado] = useState("");
  const [preciosIniciales, setPreciosIniciales] = useState<Record<string, string>>({});
  function seleccionarProducto(id: string) {
    setProductoSeleccionado(id);
    const campos: Record<string, string> = { warehouse: "warehouse_price", public: "public_price", wholesale: "wholesale_price" };
    setPreciosIniciales(Object.fromEntries(precios.filter((precio) => precio.productoId === id && campos[precio.tipo]).map((precio) => [campos[precio.tipo], precio.precio])));
  }
  useEffect(() => {
    const temporizador = window.setTimeout(() => setBusquedaAplicada(busquedaProducto), 300);
    return () => window.clearTimeout(temporizador);
  }, [busquedaProducto]);
  const consulta = busquedaAplicada.trim().toLocaleLowerCase("es");
  const productosFiltrados = productos.filter((producto) =>
    producto.activo && [producto.codigo, producto.nombre, producto.detalle].some((valor) =>
      valor.toLocaleLowerCase("es").includes(consulta),
    ),
  );
  const [estado, accion, pendiente] = useActionState(async (anterior: { mensaje: string; ok: boolean }, datos: FormData) => {
    if (mode === "existente") {
      for (const campo of ["warehouse_price", "public_price", "wholesale_price"]) {
        if (String(datos.get(campo) ?? "") === (preciosIniciales[campo] ?? "")) datos.delete(campo);
      }
    }
    const resultado = await registrarIngreso(anterior, datos);
    if (resultado.ok && mode === "existente") {
      setProductoSeleccionado("");
      setBusquedaProducto("");
      setPreciosIniciales({});
    }
    return resultado;
  }, {
    mensaje: "",
    ok: false,
  });

  return (
    <>
      <section className="mb-5 rounded-[20px] border border-[#dce6f0] bg-white px-7 py-[25px] shadow-[0_8px_24px_#183c5b0b] max-[760px]:p-[21px] [&_p]:text-xs">
        <div className="mb-5 flex items-start justify-between gap-[15px] [&_h2]:m-0 [&_h2]:mb-1 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-[-.01em] [&_p]:text-sm [&_p]:leading-6 [&_p]:text-[#526b85]">
          <div>
            <h2>¿Qué deseas registrar?</h2>
            <p>Selecciona una opción para continuar.</p>
          </div>
          <span className="text-xs font-bold tracking-[.11em] text-[#526b85] max-[480px]:hidden">01 / INGRESO</span>
        </div>
        <div className="grid grid-cols-2 gap-4 max-[760px]:grid-cols-1">
          <button
            type="button"
            className={`flex items-center gap-3.5 min-h-[88px] rounded-2xl border p-4 text-left transition-all hover:border-hidro-azul focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-hidro-azul ${mode === "nuevo" ? "border-hidro-azul bg-[#edf5ff] shadow-[0_0_0_1px_#0759bd]" : "border-[#dce6e9] bg-white"}`}
            onClick={() => setMode("nuevo")}
            aria-pressed={mode === "nuevo"}
          >
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg text-lg font-bold ${mode === "nuevo" ? "bg-hidro-azul text-white" : "bg-[#f0f4f7] text-[#4a6375]"}`}>＋</span>
            <span>
              <strong className="block text-base font-bold text-hidro-texto">Nuevo producto</strong>
              <small className="mt-1 block text-sm leading-5 text-[#526b85]">
                Agrega un producto al catálogo y registra su cantidad inicial.
              </small>
            </span>
            <span className={`ml-auto h-4 w-4 shrink-0 rounded-full border bg-white ${mode === "nuevo" ? "border-4 border-hidro-azul" : "border-[#c4d2d7]"}`} />
          </button>
          <button
            type="button"
            className={`flex items-center gap-3.5 min-h-[88px] rounded-2xl border p-4 text-left transition-all hover:border-hidro-azul focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-hidro-azul ${mode === "existente" ? "border-hidro-azul bg-[#edf5ff] shadow-[0_0_0_1px_#0759bd]" : "border-[#dce6e9] bg-white"}`}
            onClick={() => setMode("existente")}
            aria-pressed={mode === "existente"}
          >
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg text-lg font-bold ${mode === "existente" ? "bg-hidro-azul text-white" : "bg-[#f0f4f7] text-[#4a6375]"}`}>▤</span>
            <span>
              <strong className="block text-base font-bold text-hidro-texto">Producto existente</strong>
              <small className="mt-1 block text-sm leading-5 text-[#526b85]">
                Registra la llegada de más unidades de un producto.
              </small>
            </span>
            <span className={`ml-auto h-4 w-4 shrink-0 rounded-full border bg-white ${mode === "existente" ? "border-4 border-hidro-azul" : "border-[#c4d2d7]"}`} />
          </button>
        </div>
      </section>

      <form className="mb-5 rounded-[20px] border border-[#dce6f0] bg-white px-7 py-[25px] shadow-[0_8px_24px_#183c5b0b] max-[760px]:p-[21px] [&_p]:text-xs" action={accion} key={mode}>
        <input type="hidden" name="mode" value={mode} />
        <div className="mb-5 flex items-center gap-3.5 [&_h2]:m-0 [&_h2]:text-xl [&_h2]:font-bold [&_p]:m-0 [&_p]:text-sm [&_p]:leading-6 [&_p]:text-[#526b85]">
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
                placeholder="Ej. Bomba periférica 1 HP"
              />
            </Field>
            <Field
              label="Código del producto *"
              hint={
                codigoSugerido
                  ? "Se sugirió un código a partir del mayor registrado. Puedes cambiarlo."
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
            <Field label="Familia de productos *">
              <input name="family" required placeholder="Ej. Bombas o repuestos" />
            </Field>
            <Field label="Grupo de productos *">
              <input
                name="product_group"
                required
                placeholder="Ej. Bombas centrífugas"
              />
            </Field>
            <Field label="Tipo o subgrupo *">
              <input
                name="subgroup"
                required
                placeholder="Ej. Bombas centrífugas monoblock"
              />
            </Field>
            <Field label="Unidad de medida *" hint="Ej.: pieza, metro o litro.">
              <input name="base_unit" required placeholder="Ej. Pieza" />
            </Field>
            <Field label="Medida o tamaño">
              <input name="size_text" placeholder="Ej. 1/2 pulgadas" />
            </Field>
          </div>
        ) : (
          <div className="grid gap-4">
          <Field label="Buscar producto" hint="Busca por código, nombre o característica.">
            <input
              type="search"
              value={busquedaProducto}
              onChange={(event) => { setBusquedaProducto(event.target.value); seleccionarProducto(""); }}
              placeholder="Ej. código o nombre"
              autoComplete="off"
            />
          </Field>
          {busquedaProducto.trim() && !productoSeleccionado && (
            <div className="rounded-xl border border-[#dce6f0] bg-[#f7faff] p-3" aria-live="polite">
              {busquedaProducto !== busquedaAplicada ? (
                <p className="p-2 text-sm text-[#526b85]">Buscando productos…</p>
              ) : productosFiltrados.length === 0 ? (
                <p className="p-2 text-sm text-[#526b85]">No encontramos productos activos con ese código o nombre.</p>
              ) : (
                <>
                  <p className="mb-2 px-2 text-sm font-semibold text-[#526b85]">Selecciona un producto</p>
                  <ul className="max-h-60 overflow-y-auto">
                    {productosFiltrados.slice(0, 30).map((producto) => (
                      <li key={producto.id}>
                        <button
                          type="button"
                          onClick={() => seleccionarProducto(producto.id)}
                          className="flex min-h-11 w-full flex-col items-start rounded-lg px-3 py-2 text-left text-sm text-hidro-texto hover:bg-[#eaf2ff] focus-visible:outline-2 focus-visible:outline-hidro-azul disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <span className="font-semibold">{producto.nombre}</span>
                          <span className="text-xs text-[#526b85]">Código {producto.codigo || "Sin código"}{producto.detalle ? ` · ${producto.detalle}` : ""}</span>
                          {!producto.unidad && <span className="text-xs text-amber-800">Unidad de medida pendiente</span>}
                        </button>
                      </li>
                    ))}
                  </ul>
                  {productosFiltrados.length > 30 && <p className="mt-2 px-2 text-xs text-[#526b85]">Mostrando 30 coincidencias. Escribe más para precisar la búsqueda.</p>}
                </>
              )}
            </div>
          )}
          <Field label="Producto *" hint={productosFiltrados.length === 0 ? "No encontramos productos activos con ese código o nombre." : undefined}>
            <select name="product_id" required disabled={busquedaProducto !== busquedaAplicada} value={productoSeleccionado} onChange={(event) => seleccionarProducto(event.target.value)}>
              <option value="">Selecciona un producto</option>
              {productosFiltrados
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.codigo || "Sin código"} · {p.nombre}{p.detalle ? ` · ${p.detalle}` : ""}{!p.unidad ? " · Unidad pendiente" : ""}
                  </option>
                ))}
            </select>
          </Field>
          {productoSeleccionado && !productos.find((p) => p.id === productoSeleccionado)?.unidad && (
            <Field label="Unidad de medida *" hint="Confirma la unidad que corresponde a las cantidades registradas, por ejemplo pieza, metro o litro.">
              <input name="base_unit" required maxLength={150} placeholder="Ej. Pieza" />
            </Field>
          )}
          {productoSeleccionado && productos.find((p) => p.id === productoSeleccionado)?.unidad && (
            <p className="text-sm text-[#526b85]">Unidad de medida: <strong>{productos.find((p) => p.id === productoSeleccionado)?.unidad}</strong></p>
          )}
          </div>
        )}

        <div className="my-6 border-t border-[#edf1f3]" />

        <div className="mb-5 flex items-center gap-3.5 [&_h2]:m-0 [&_h2]:text-xl [&_h2]:font-bold [&_p]:m-0 [&_p]:text-sm [&_p]:leading-6 [&_p]:text-[#526b85]">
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
          <Field label="Costo de compra por unidad (Bs) *" hint="Costo por cada unidad de medida del producto.">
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
            label="Precio de almacén por unidad (Bs)"
            hint="Muestra el precio vigente. Puedes cambiarlo; dejarlo vacío conserva el precio actual."
          >
            <input
              name="warehouse_price"
              key={`${mode}-${productoSeleccionado}-warehouse`}
              defaultValue={mode === "existente" ? preciosIniciales.warehouse_price ?? "" : ""}
              type="number"
              min="0"
              step="0.0001"
              placeholder="Sin precio registrado"
            />
          </Field>
          <Field label="Número de comprobante o referencia">
            <input
              name="reference"
              placeholder="Ej. Número de comprobante"
            />
          </Field>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-[19px] max-[760px]:grid-cols-1">
          <Field
            label="Precio al público por unidad (Bs)"
            hint="Muestra el precio vigente. Puedes cambiarlo; dejarlo vacío conserva el precio actual."
          >
            <input
              name="public_price"
              key={`${mode}-${productoSeleccionado}-public`}
              defaultValue={mode === "existente" ? preciosIniciales.public_price ?? "" : ""}
              type="number"
              min="0"
              step="0.0001"
              placeholder="Sin precio registrado"
            />
          </Field>
          <Field
            label="Precio al por mayor por unidad (Bs)"
            hint="Muestra el precio vigente. Puedes cambiarlo; dejarlo vacío conserva el precio actual."
          >
            <input
              name="wholesale_price"
              key={`${mode}-${productoSeleccionado}-wholesale`}
              defaultValue={mode === "existente" ? preciosIniciales.wholesale_price ?? "" : ""}
              type="number"
              min="0"
              step="0.0001"
              placeholder="Sin precio registrado"
            />
          </Field>
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-[#edf1f3] pt-5 text-sm text-[#526b85] max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-3">
          <span>* Campos obligatorios</span>
          <button
            className="min-h-12 rounded-xl border-0 bg-hidro-azul px-5 py-3 text-sm font-bold text-white hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-hidro-azul disabled:opacity-50 max-[760px]:w-full [&_span]:ml-[15px]"
            type="submit"
            disabled={pendiente || ubicaciones.length === 0 || (mode === "existente" && busquedaProducto !== busquedaAplicada)}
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
