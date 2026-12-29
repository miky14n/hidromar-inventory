"use client";
import { useState } from "react";
import { useExistencias } from "@/lib/inventario/contexto";

const formato = new Intl.NumberFormat("es-BO", { maximumFractionDigits: 3 });

export default function ListaExistencias() {
  const { productos, ubicacion, setUbicacion, busqueda, setBusqueda, ubicacionesDemo, nombreUbicacion } = useExistencias();
  const [pagina, setPagina] = useState(1);
  const porPagina = 12;
  const paginas = Math.max(1, Math.ceil(productos.length / porPagina));
  const paginaActual = Math.min(pagina, paginas);
  const inicio = (paginaActual - 1) * porPagina;
  const productosVisibles = productos.slice(inicio, inicio + porPagina);
  return (
    <section className="mb-5 rounded-[20px] border border-[#dce6f0] bg-white px-7 py-[25px] shadow-[0_8px_24px_#183c5b0b] max-[760px]:p-[20px_15px]">
      <div className="mb-5 flex items-end justify-between gap-4 max-[760px]:items-start [&_h2]:mb-1 [&_h2]:mt-1.5 [&_h2]:text-[18px] [&_h2]:font-bold max-[760px]:[&_h2]:text-base [&_p]:text-xs [&_p]:text-[#687b92] max-[760px]:[&_p]:max-w-[230px]">
        <div>
          <span className="text-[9px] font-bold tracking-[.13em] text-[#8095ad]">DETALLE DE INVENTARIO</span>
          <h2>Existencias por producto</h2>
          <p>Encuentra un producto y consulta dónde está disponible.</p>
        </div>
        <span className="flex items-center gap-1.5 whitespace-nowrap rounded-[20px] bg-[#eef4fa] px-3 py-1.5 text-[11px] font-bold text-[#325b88] max-[380px]:p-1.5 max-[380px]:text-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0759bd]" /> {productos.length} {productos.length === 1 ? "resultado" : "resultados"}
        </span>
      </div>
      <div className="mb-4 flex items-center gap-3 max-[760px]:flex-col">
        <label className="relative flex flex-1 items-center max-[760px]:w-full [&_svg]:absolute [&_svg]:left-3.5 [&_svg]:h-[18px] [&_svg]:w-[18px] [&_svg]:text-[#8fa3ba] [&_input]:h-[46px] [&_input]:w-full [&_input]:rounded-[9px] [&_input]:border [&_input]:border-[#d9e5f1] [&_input]:bg-white [&_input]:pl-11 [&_input]:pr-3 [&_input]:text-base [&_input]:text-[#1b3d64] [&_input]:outline-none [&_input::placeholder]:text-[#9bb0c4] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b]">
          <span className="sr-only">Buscar existencias</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 4.5 4.5" />
          </svg>
          <input type="search" placeholder="Buscar por código, producto o característica..." value={busqueda} onChange={(event) => { setBusqueda(event.target.value); setPagina(1); }} />
        </label>
        <label className="relative flex items-center max-[760px]:w-full [&_svg]:absolute [&_svg]:left-3.5 [&_svg]:h-[18px] [&_svg]:w-[18px] [&_svg]:text-[#8fa3ba] [&_select]:h-[46px] [&_select]:min-w-[230px] [&_select]:rounded-[9px] [&_select]:border [&_select]:border-[#d9e5f1] [&_select]:bg-white [&_select]:pl-11 [&_select]:pr-8 [&_select]:text-base [&_select]:text-[#1b3d64] [&_select]:outline-none [&_select:focus]:border-[#0759bd] max-[760px]:[&_select]:w-full">
          <span className="sr-only">Filtrar por ubicación</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <select value={ubicacion} onChange={(event) => { setUbicacion(event.target.value); setPagina(1); }}>
            <option value="todas">Todas las ubicaciones</option>
            {ubicacionesDemo.map((item) => (
              <option key={item.id} value={item.id}>{item.nombre}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="mb-2 flex justify-between px-4 text-xs font-bold tracking-[.08em] text-[#526b85] max-[760px]:hidden">
        <span>PRODUCTO</span>
        <span>{ubicacion === "todas" ? "EXISTENCIA TOTAL" : "EXISTENCIA EN UBICACIÓN"}</span>
      </div>
      <div className="overflow-hidden rounded-[9px] border border-[#e5edf5]" aria-live="polite">
        {productosVisibles.map(({ producto, saldos, total }) => (
          <details className="group border-b border-[#eaf0f5] last:border-b-0" key={producto.id}>
            <summary className="flex cursor-pointer list-none items-center gap-4 p-5 hover:bg-[#f8fbff] focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-[#0759bd] max-[760px]:flex-wrap max-[760px]:gap-3 max-[760px]:p-4 [&::-webkit-details-marker]:hidden">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[11px] border border-[#e1edf9] bg-[#f8fbff] text-[#0759bd] max-[760px]:h-9 max-[760px]:w-9 max-[760px]:rounded-[9px] max-[380px]:hidden [&_svg]:h-[23px] [&_svg]:w-[23px] max-[760px]:[&_svg]:h-[19px] max-[760px]:[&_svg]:w-[19px]" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                  <path d="m4 8 8-4 8 4v8l-8 4-8-4z" />
                  <path d="m4 8 8 4 8-4M12 12v8" />
                </svg>
              </span>
              <span className="min-w-0 flex-1 [&_strong]:block [&_strong]:break-words [&_strong]:text-base [&_strong]:font-semibold [&_strong]:text-[#172e4c] [&_small]:mt-1.5 [&_small]:block [&_small]:break-words [&_small]:text-sm [&_small]:leading-5 [&_small]:text-[#526b85]">
                <strong>{producto.nombre}</strong>
                <small>{producto.detalle || "Características sin especificar"}</small>
                <span className="mt-1.5 inline-block rounded bg-[#eef5fd] px-1.5 py-0.5 text-xs font-bold text-[#315b86]">{producto.codigo ? `#${producto.codigo}` : "Sin código"}</span>
              </span>
              <span className="min-w-[120px] text-right whitespace-nowrap max-[760px]:min-w-[76px] [&>small]:mb-1 [&>small]:block [&>small]:text-[9px] [&>small]:font-bold [&>small]:tracking-[.09em] [&>small]:text-[#526b85] max-[760px]:[&>small]:text-[10px] [&>strong]:block [&>strong]:text-[18px] [&>strong]:font-bold [&>strong]:text-[#123a70] max-[760px]:[&>strong]:text-[15px] [&>strong>span]:text-[11px] [&>strong>span]:font-normal [&>strong>span]:text-[#8192a5] max-[760px]:[&>strong>span]:text-[10px] max-[420px]:[&>strong>span]:mt-[3px] max-[420px]:[&>strong>span]:block">
                <small>{!producto.unidad ? "CANTIDAD REGISTRADA" : ubicacion === "todas" ? "EXISTENCIA TOTAL" : "EXISTENCIA"}</small>
                {saldos.length === 0 ? <strong className="whitespace-normal">Sin movimientos</strong> : <strong>{formato.format(total)} <span>{producto.unidad ? producto.unidad.toLocaleLowerCase("es") : "unidad pendiente"}</span></strong>}
                <span className="mt-1 block text-[10px] text-[#526b85] max-[760px]:max-w-[90px] max-[760px]:text-[9px] max-[760px]:whitespace-normal">{nombreUbicacion ?? `${saldos.length} ${saldos.length === 1 ? "ubicación" : "ubicaciones"}`}</span>
              </span>
              <span className="ml-2.5 flex items-center gap-1.5 border-l border-[#edf2f7] pl-3.5 text-[10px] font-bold text-[#6383a5] max-[760px]:ml-0 max-[760px]:pl-1.5 max-[760px]:[&>span:first-child]:hidden">
                <span>Ver detalle</span>
                <span className="text-lg text-[#6b84a3] transition-transform duration-150 group-open:rotate-180" aria-hidden="true">⌄</span>
              </span>
            </summary>
            <div className="border-t border-[#edf2f8] bg-[#f8fbff] p-[16px_18px_17px_76px] max-[760px]:p-3.5">
              <div className="mb-2 text-xs font-bold tracking-[.1em] text-[#526b85]">DESGLOSE POR UBICACIÓN</div>
              {!producto.unidad && <p className="text-xs text-amber-800">La unidad está pendiente de confirmación; revisa las cantidades antes de operar.</p>}
              {saldos.length === 0 && <p className="text-xs text-[#526b85]">No hay movimientos registrados para este producto.</p>}
              {saldos.map((saldo) => {
                const lugar = ubicacionesDemo.find((item) => item.id === saldo.ubicacionId);
                return (
                  <div className="flex items-center justify-between gap-3 border-b border-[#e8eef5] py-2.5 text-[#37516e] last:border-b-0" key={saldo.ubicacionId}>
                    <span className="flex items-center gap-2.5 [&_strong]:text-xs [&_strong]:font-semibold [&_small]:mt-1 [&_small]:block [&_small]:text-[10px] [&_small]:text-[#98a7b7]">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#72a5df]" />
                      <span>
                        <strong>{lugar?.nombre}</strong>
                        <small>{lugar?.tipo === "store" ? "Tienda" : lugar?.tipo === "warehouse" ? "Almacén" : lugar?.tipo}</small>
                      </span>
                    </span>
                    <span className="text-xs font-bold whitespace-nowrap [&_small]:font-normal [&_small]:text-[#8192a5]">
                      {formato.format(saldo.cantidad)} <small>{producto.unidad ? producto.unidad.toLocaleLowerCase("es") : "unidad pendiente"}</small>
                    </span>
                  </div>
                );
              })}
            </div>
          </details>
        ))}
        {productos.length === 0 && (
          <div className="p-8 text-center [&_strong]:block [&_strong]:text-sm [&_strong]:text-[#294a6d] [&_p]:mt-1.5 [&_p]:text-xs [&_p]:text-[#7b90a6]">
            <strong>No encontramos existencias</strong>
            <p>Prueba con otra búsqueda o selecciona otra ubicación.</p>
          </div>
        )}
      </div>
      {productos.length > 0 && <nav aria-label="Paginación de existencias" className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-[#526b85]">
        <span>Mostrando {inicio + 1}–{Math.min(inicio + porPagina, productos.length)} de {productos.length}</span>
        <div className="flex items-center gap-2"><button type="button" className="min-h-11 rounded-lg border border-[#d9e5f1] px-3 font-semibold text-[#315b86] focus-visible:outline-2 focus-visible:outline-hidro-azul disabled:opacity-40" disabled={paginaActual === 1} onClick={() => setPagina(paginaActual - 1)}>Anterior</button><span className="text-xs font-semibold">{paginaActual} / {paginas}</span><button type="button" className="min-h-11 rounded-lg border border-[#d9e5f1] px-3 font-semibold text-[#315b86] focus-visible:outline-2 focus-visible:outline-hidro-azul disabled:opacity-40" disabled={paginaActual === paginas} onClick={() => setPagina(paginaActual + 1)}>Siguiente</button></div>
      </nav>}
      <div className="mt-4 flex items-center gap-2 text-[11px] leading-[1.5] text-[#526b85] [&_span]:text-sm [&_span]:text-[#4781c0]">
        <span aria-hidden="true">ⓘ</span> Los productos pueden compartir código. Utiliza sus características para diferenciarlos.
      </div>
    </section>
  );
}
