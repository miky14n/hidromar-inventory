"use client";

import { useState } from "react";
import type { Producto } from "@/lib/tipos/inventario";

export default function CatalogoProductos({ productos: productosDb }: { productos: Producto[] }) {
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState("todos");
  const texto = busqueda.trim().toLocaleLowerCase("es");
  const productos = productosDb.filter((producto) => {
    const coincide = [producto.codigo, producto.nombre, producto.detalle, producto.familia, producto.grupo].some((valor) => valor.toLocaleLowerCase("es").includes(texto));
    return coincide && (estado === "todos" || producto.activo === (estado === "activos"));
  });

  return (
    <section className="mb-5 rounded-xl border border-[#e4ecef] bg-white px-7 py-[25px] shadow-[0_3px_12px_#183a4910] max-[760px]:p-[21px] [&_p]:text-xs">
      <div className="mb-5 flex items-start justify-between gap-[15px] max-[760px]:gap-2 [&_h2]:m-0 [&_h2]:mb-1 [&_h2]:text-base [&_h2]:font-bold [&_h2]:tracking-[-.01em] [&_p]:text-xs [&_p]:text-[#687b92]">
        <div>
          <h2>Catálogo de productos</h2>
          <p>Busca por código, nombre o característica para identificar cada producto.</p>
        </div>
        <span className="whitespace-nowrap rounded-md bg-[#f0f5fb] px-2.5 py-[7px] text-[11px] font-bold text-[#506b8c] max-[760px]:text-[10px]">
          {productos.length} {productos.length === 1 ? "producto" : "productos"}
        </span>
      </div>
      <div className="mb-5 flex gap-3 max-[760px]:flex-wrap">
        <label className="relative flex h-11 flex-1 items-center max-[760px]:basis-full [&>span:not(.sr-only)]:absolute [&>span:not(.sr-only)]:left-3.5 [&>span:not(.sr-only)]:text-base [&>span:not(.sr-only)]:text-[#8fa3ba] [&_input]:h-full [&_input]:w-full [&_input]:rounded-[9px] [&_input]:border [&_input]:border-[#d9e5f1] [&_input]:bg-white [&_input]:pl-10 [&_input]:pr-3 [&_input]:text-[13px] [&_input]:text-[#1b3d64] [&_input]:outline-none [&_input::placeholder]:text-[#9bb0c4] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b]">
          <span className="sr-only">Buscar productos</span>
          <span aria-hidden="true">⌕</span>
          <input type="search" placeholder="Buscar por nombre, código o medida..." value={busqueda} onChange={(event) => setBusqueda(event.target.value)} />
        </label>
        <label className="relative flex h-11 items-center max-[760px]:w-full [&_select]:h-full [&_select]:min-w-[170px] [&_select]:rounded-[9px] [&_select]:border [&_select]:border-[#d9e5f1] [&_select]:bg-white [&_select]:px-3.5 [&_select]:text-[13px] [&_select]:text-[#1b3d64] [&_select]:outline-none [&_select:focus]:border-[#0759bd] max-[760px]:[&_select]:w-full">
          <span className="sr-only">Filtrar por estado</span>
          <select value={estado} onChange={(event) => setEstado(event.target.value)}>
            <option value="todos">Todos los estados</option>
            <option value="activos">Activos</option>
            <option value="inactivos">Inactivos</option>
          </select>
        </label>
      </div>
      <div className="overflow-hidden rounded-[9px] border border-[#e5edf5]" aria-live="polite">
        <div className="grid grid-cols-[2.2fr_1fr_1.4fr_1fr_1fr] gap-3 bg-[#f8fbff] px-4 py-3 text-[10px] font-bold tracking-[.12em] text-[#8fa0b5] max-[760px]:hidden">
          <span>PRODUCTO</span>
          <span>CÓDIGO</span>
          <span>FAMILIA / GRUPO</span>
          <span>UNIDAD</span>
          <span>ESTADO</span>
        </div>
        {productos.map((producto) => (
          <article className="grid grid-cols-[2.2fr_1fr_1.4fr_1fr_1fr] items-center gap-3 border-b border-[#eaf0f5] px-4 py-3.5 last:border-b-0 hover:bg-[#f8fbff] max-[760px]:grid-cols-2 max-[760px]:gap-2 max-[760px]:p-3" key={producto.id}>
            <div className="flex items-center gap-3 max-[760px]:col-span-2 [&_strong]:block [&_strong]:text-[13px] [&_strong]:font-semibold [&_strong]:text-[#172e4c] [&_small]:mt-1 [&_small]:block [&_small]:text-[11px] [&_small]:text-[#8295a8]">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#ebf3ff] text-[#0759bd]" aria-hidden="true">▧</span>
              <div>
                <strong>{producto.nombre}</strong>
                <small>{producto.detalle}</small>
              </div>
            </div>
            <div className="text-xs text-[#2b4c6e] max-[760px]:flex max-[760px]:flex-col max-[760px]:gap-1">
              <span className="hidden text-[9px] font-bold tracking-[.08em] text-[#91a3b7] max-[760px]:block">Código</span>
              <span className="inline-block font-mono text-[11px] font-semibold text-[#305784]">{producto.codigo}</span>
            </div>
            <div className="text-xs text-[#2b4c6e] max-[760px]:flex max-[760px]:flex-col max-[760px]:gap-1">
              <span className="hidden text-[9px] font-bold tracking-[.08em] text-[#91a3b7] max-[760px]:block">Familia / grupo</span>
              <span>{producto.familia}<small className="ml-1 text-[11px] text-[#8295a8] max-[760px]:ml-0 max-[760px]:block">{producto.grupo}</small></span>
            </div>
            <div className="text-xs text-[#2b4c6e] max-[760px]:flex max-[760px]:flex-col max-[760px]:gap-1">
              <span className="hidden text-[9px] font-bold tracking-[.08em] text-[#91a3b7] max-[760px]:block">Unidad</span>
              <span>{producto.unidad}</span>
            </div>
            <div className="text-xs text-[#2b4c6e] max-[760px]:flex max-[760px]:flex-col max-[760px]:gap-1">
              <span className="hidden text-[9px] font-bold tracking-[.08em] text-[#91a3b7] max-[760px]:block">Estado</span>
              <span className={`inline-block rounded-full px-2.5 py-1 text-[10px] font-bold ${producto.activo ? "bg-[#e6f7ee] text-[#1c7446]" : "bg-[#f4f6f8] text-[#718294]"}`}>{producto.activo ? "Activo" : "Inactivo"}</span>
            </div>
          </article>
        ))}
        {productos.length === 0 && (
          <div className="p-8 text-center [&_strong]:block [&_strong]:text-sm [&_strong]:text-[#294a6d] [&_p]:mt-1.5 [&_p]:text-xs [&_p]:text-[#7b90a6]">
            <strong>No encontramos productos</strong>
            <p>Prueba con otro término o cambia el filtro de estado.</p>
          </div>
        )}
      </div>
      <div className="mt-4 text-[11px] leading-[1.5] text-[#788da3]">Los productos pueden compartir código comercial. Revisa su descripción y características para diferenciarlos.</div>
    </section>
  );
}
