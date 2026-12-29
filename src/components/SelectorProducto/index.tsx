"use client";

import { useState } from "react";
import type { Producto, Existencia } from "@/lib/tipos/inventario";

export type PrecioVenta = { productoId: string; tipo: string; precio: number };
export type LineaVenta = { productoId: string; cantidad: number; tipo: "public" | "wholesale"; precio: string };
const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function SelectorProducto({
  tienda,
  tipo,
  productos,
  existencias,
  precios,
  lineas,
  alAgregar,
}: {
  tienda: string;
  tipo: "public" | "wholesale";
  productos: Producto[];
  existencias: Existencia[];
  precios: PrecioVenta[];
  lineas: LineaVenta[];
  alAgregar: (linea: LineaVenta) => void;
}) {
  const [producto, setProducto] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [cantidad, setCantidad] = useState("1");
  const [aviso, setAviso] = useState("");
  const normalizar = (valor: string) =>
    valor
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("es");
  const consulta = normalizar(busqueda.trim());
  const resultados = consulta
    ? productos.filter(
        (p) =>
          p.activo &&
          [p.nombre, p.codigo, p.detalle].some((v) =>
            normalizar(v).includes(consulta)
          )
      )
    : [];

  function agregar() {
    const unidades = Number(cantidad);
    const precio = precios.find(
      (p) => p.productoId === producto && p.tipo === tipo
    );
    const saldo =
      existencias.find(
        (s) => s.productoId === producto && s.ubicacionId === tienda
      )?.cantidad ?? 0;
    if (
      !precio ||
      !productos.some((p) => p.id === producto && p.activo && p.unidad) ||
      lineas.some((l) => l.productoId === producto) ||
      !Number.isSafeInteger(unidades) ||
      unidades < 1 ||
      unidades > saldo
    ) {
      setAviso(
        "Selecciona un producto con precio vigente y una cantidad disponible."
      );
      return;
    }
    alAgregar({
      productoId: producto,
      cantidad: unidades,
      tipo,
      precio: String(precio.precio),
    });
    setProducto("");
    setBusqueda("");
    setCantidad("1");
    setAviso("");
  }

  return (
    <>
      <div className="my-[18px]">
        <label className="flex flex-col gap-2 text-sm font-semibold text-[#294968] [&_input]:h-12 [&_input]:w-full [&_input]:min-w-0 [&_input]:rounded-xl [&_input]:border [&_input]:border-[#bfcfdf] [&_input]:bg-white [&_input]:px-3 [&_input]:text-base [&_input]:text-hidro-texto [&_input:focus]:outline-2 [&_input:focus]:outline-offset-2 [&_input:focus]:outline-hidro-azul">
          <span>Buscar producto</span>
          <input
            type="search"
            value={busqueda}
            onChange={(e) => {
              setBusqueda(e.target.value);
              setProducto("");
              setAviso("");
            }}
            placeholder="Escribe el nombre, código o medida"
            autoComplete="off"
            aria-describedby="venta-busqueda-ayuda"
          />
        </label>
        <p id="venta-busqueda-ayuda" className="mt-[11px] text-xs! leading-5 text-[#526b85]!">
          {!tienda
            ? "Selecciona una tienda para comprobar sus existencias."
            : producto
            ? "Producto seleccionado. Edita la búsqueda para elegir otro."
            : "Selecciona un resultado para agregarlo a la venta."}
        </p>
        {consulta && !producto && (
          <div
            className="mt-2.5 max-h-[280px] overflow-y-auto rounded-[10px] border border-[#dce8f5] bg-white"
            aria-label="Resultados de búsqueda"
            aria-live="polite"
          >
            {resultados.length === 0 ? (
              <p className="p-3.5 text-xs text-[#637b95]">
                No encontramos productos con ese nombre, código o medida.
              </p>
            ) : (
              resultados.slice(0, 30).map((p) => {
                const saldo =
                  existencias.find(
                    (s) => s.productoId === p.id && s.ubicacionId === tienda
                  )?.cantidad ?? 0;
                const precio = precios.find(
                  (v) => v.productoId === p.id && v.tipo === tipo
                );
                const agregado = lineas.some((l) => l.productoId === p.id);
                const motivo = !tienda
                  ? "Selecciona una tienda"
                  : agregado
                  ? "Ya está en la venta"
                  : !p.unidad
                  ? "Unidad de medida pendiente"
                  : saldo <= 0
                  ? "Sin existencias en esta tienda"
                  : !precio
                  ? "Sin precio vigente"
                  : `Disponible: ${saldo} · Bs ${dinero.format(precio.precio)}`;
                return (
                  <button
                    type="button"
                    key={p.id}
                    className="flex w-full items-center justify-between gap-3 border-b border-[#edf2f7] bg-white p-[12px_14px] text-left text-[#244a75] last:border-b-0 hover:not-disabled:bg-[#eaf4ff] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0759bd] disabled:cursor-not-allowed disabled:bg-[#f8fafc] disabled:text-[#8495a7] max-[480px]:flex-col max-[480px]:items-start [&_small]:mt-1 [&_small]:block [&_small]:text-[11px] [&_strong]:block [&_strong]:text-[13px]"
                    disabled={!tienda || agregado || !p.unidad || saldo <= 0 || !precio}
                    aria-pressed={false}
                    onClick={() => {
                      setProducto(p.id);
                      setAviso("");
                    }}
                  >
                    <span>
                      <strong>{p.nombre}</strong>
                      <small>
                        {p.codigo || "Sin código"}
                        {p.detalle ? ` · ${p.detalle}` : ""}
                      </small>
                    </span>
                    <span className="shrink-0 text-right text-[11px] max-[480px]:text-left">{motivo}</span>
                  </button>
                );
              })
            )}
            {resultados.length > 30 && (
              <p className="p-3.5 text-xs text-[#637b95]">
                Mostrando 30 resultados. Escribe más caracteres para precisar la búsqueda.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-x-5 gap-y-[19px] max-[760px]:grid-cols-1">
        <label className="flex flex-col gap-2 text-sm font-semibold text-[#294968] [&_input]:h-12 [&_input]:w-full [&_input]:min-w-0 [&_input]:rounded-xl [&_input]:border [&_input]:border-[#bfcfdf] [&_input]:bg-white [&_input]:px-3 [&_input]:text-base [&_input]:text-hidro-texto">
          <span>Producto seleccionado</span>
          <input
            readOnly
            value={
              productos.find((p) => p.id === producto)?.nombre ??
              "Selecciona un resultado"
            }
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-[#294968] [&_input]:h-12 [&_input]:w-full [&_input]:min-w-0 [&_input]:rounded-xl [&_input]:border [&_input]:border-[#bfcfdf] [&_input]:bg-white [&_input]:px-3 [&_input]:text-base [&_input]:text-hidro-texto [&_input:focus]:outline-2 [&_input:focus]:outline-offset-2 [&_input:focus]:outline-hidro-azul">
          <span>Cantidad</span>
          <input
            type="number"
            min="1"
            step="1"
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
          />
        </label>
        <div className="col-span-2 flex max-[760px]:col-span-1">
          <button
            type="button"
            className="min-h-12 rounded-xl border border-[#b8cfe7] bg-[#f0f6ff] px-5 text-sm font-bold text-hidro-azul hover:bg-[#e1eeff] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-hidro-azul disabled:opacity-40"
            disabled={!producto}
            onClick={agregar}
          >
            ＋ Agregar producto
          </button>
        </div>
      </div>
      {aviso && <p className="mt-3 text-xs text-[#c82333]" role="status">{aviso}</p>}
    </>
  );
}
