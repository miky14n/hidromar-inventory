"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { confirmarTraspaso } from "@/lib/api/traspasos";

type Estado = string;
type Traspaso = { id: string; fecha: string; origen: string; destino: string; estado: Estado; pago: boolean; lineas: { nombre: string; codigo: string; detalle: string; cantidad: number; precio: number }[] };
const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function HistorialTraspasos({ registrosIniciales: registros }: { registrosIniciales: Traspaso[] }) {
  const router = useRouter();
  const [guardando, iniciarTransicion] = useTransition();
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState("todos");
  const [seleccion, setSeleccion] = useState<string | null>(null);
  const [mensaje, setMensaje] = useState("");
  const dialogo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!seleccion) return;
    const anterior = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const botones = dialogo.current?.querySelectorAll<HTMLButtonElement>("button");
    botones?.[0]?.focus();
    const teclado = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSeleccion(null);
      if (event.key === "Tab" && botones?.length) {
        const primero = botones[0];
        const ultimo = botones[botones.length - 1];
        if (event.shiftKey && document.activeElement === primero) { event.preventDefault(); ultimo.focus(); }
        else if (!event.shiftKey && document.activeElement === ultimo) { event.preventDefault(); primero.focus(); }
      }
    };
    document.addEventListener("keydown", teclado);
    return () => { document.removeEventListener("keydown", teclado); anterior?.focus(); };
  }, [seleccion]);

  const consulta = busqueda.trim().toLocaleLowerCase("es");
  const visibles = registros.filter((item) => (estado === "todos" || item.estado === estado) && [item.id, item.origen, item.destino, ...item.lineas.flatMap((linea) => [linea.nombre, linea.codigo, linea.detalle])].some((valor) => valor.toLocaleLowerCase("es").includes(consulta)));
  const seleccionado = registros.find((item) => item.id === seleccion);

  function confirmar(id: string) {
    iniciarTransicion(async () => {
      const resultado = await confirmarTraspaso(id);
      setMensaje(resultado.mensaje);
      if (resultado.ok) {
        setSeleccion(null);
        router.refresh();
      }
    });
  }

  return (
    <>
      <section className="mb-5 rounded-xl border border-[#e4ecef] bg-white px-7 py-[25px] shadow-[0_3px_12px_#183a4910] max-[760px]:p-[21px] [&_p]:text-xs">
        <div className="mb-5 flex items-end justify-between gap-4 max-[760px]:items-start [&_h2]:mb-1 [&_h2]:mt-1.5 [&_h2]:text-[18px] [&_h2]:font-bold max-[760px]:[&_h2]:text-lg [&_p]:text-xs [&_p]:text-[#526b85] max-[760px]:[&_p]:max-w-[230px]">
          <div>
            <span className="text-[9px] font-bold tracking-[.13em] text-[#8095ad]">REGISTRO DE MOVIMIENTOS</span>
            <h2>Todos los traspasos</h2>
            <p>Despliega un movimiento para consultar sus productos.</p>
          </div>
          <span className="flex items-center gap-1.5 whitespace-nowrap rounded-[20px] bg-[#eef4fa] px-3 py-1.5 text-[11px] font-bold text-[#325b88] max-[380px]:p-1.5 max-[380px]:text-[9px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0759bd]" /> {visibles.length} {visibles.length === 1 ? "resultado" : "resultados"}
          </span>
        </div>

        <div className="mb-4 flex items-center gap-3 max-[760px]:flex-col">
          <label className="relative flex flex-1 items-center max-[760px]:w-full [&_svg]:absolute [&_svg]:left-3.5 [&_svg]:h-[18px] [&_svg]:w-[18px] [&_svg]:text-[#8fa3ba] [&_input]:h-[46px] [&_input]:w-full [&_input]:rounded-[9px] [&_input]:border [&_input]:border-[#d9e5f1] [&_input]:bg-white [&_input]:pl-11 [&_input]:pr-3 [&_input]:text-base [&_input]:text-[#1b3d64] [&_input]:outline-none [&_input::placeholder]:text-[#9bb0c4] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b]">
            <span className="sr-only">Buscar traspasos</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 4.5 4.5" />
            </svg>
            <input type="search" placeholder="Buscar por número, ubicación o producto..." value={busqueda} onChange={(event) => setBusqueda(event.target.value)} />
          </label>
          <label className="relative flex items-center max-[760px]:w-full [&_svg]:absolute [&_svg]:left-3.5 [&_svg]:h-[18px] [&_svg]:w-[18px] [&_svg]:text-[#8fa3ba] [&_select]:h-[46px] [&_select]:min-w-[230px] [&_select]:rounded-[9px] [&_select]:border [&_select]:border-[#d9e5f1] [&_select]:bg-white [&_select]:pl-11 [&_select]:pr-8 [&_select]:text-base [&_select]:text-[#1b3d64] [&_select]:outline-none [&_select:focus]:border-[#0759bd] max-[760px]:[&_select]:w-full">
            <span className="sr-only">Filtrar por estado</span>
            <select value={estado} onChange={(event) => setEstado(event.target.value)}>
              <option value="todos">Todos los estados</option>
              <option value="pendiente">Pendientes</option>
              <option value="confirmado">Confirmados</option>
            </select>
          </label>
        </div>

        {mensaje && <div className="mb-4 rounded-lg bg-[#eaf4ff] p-3 text-xs text-[#125096]" role="status">{mensaje}</div>}

        <div className="overflow-hidden rounded-[9px] border border-[#e5edf5]" aria-live="polite">
          {visibles.map((item) => {
            const total = item.lineas.reduce((suma, linea) => suma + linea.cantidad * linea.precio, 0);
            return (
              <details className="group border-b border-[#eaf0f5] last:border-b-0" key={item.id}>
                <summary className="flex cursor-pointer list-none items-center gap-3 p-[15px] hover:bg-[#f8fbff] focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-[#0759bd] max-[760px]:gap-2 max-[760px]:p-[13px_10px] [&::-webkit-details-marker]:hidden">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#eaf3ff] text-base text-[#0759bd] max-[760px]:hidden" aria-hidden="true">↔</span>
                  <span className="min-w-0 flex-1 [&_small]:mt-1 [&_small]:block [&_small]:text-[11px] [&_small]:text-[#8295a8] [&_strong]:block [&_strong]:text-[13px] [&_strong]:font-semibold [&_strong]:text-[#172e4c]">
                    <strong>{item.id}</strong>
                    <small>{item.fecha} · {item.lineas.length} {item.lineas.length === 1 ? "producto" : "productos"}</small>
                  </span>
                  <span className="text-left max-[760px]:hidden [&_small]:block [&_small]:text-xs [&_small]:font-bold [&_small]:tracking-[.08em] [&_small]:text-[#91a2b5] [&_strong]:mt-1 [&_strong]:block [&_strong]:text-xs [&_strong]:font-semibold [&_strong]:text-[#25486e]">
                    <small>ORIGEN → DESTINO</small>
                    <strong>{item.origen} <span className="text-[#7095bf]">→</span> {item.destino}</strong>
                  </span>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold [&>span]:h-1.5 [&>span]:w-1.5 [&>span]:rounded-full ${item.estado === "pendiente" ? "bg-[#fff8e6] text-[#916d00] [&>span]:bg-[#d69f00]" : "bg-[#e6f8ee] text-[#1c7b48] [&>span]:bg-[#1c7b48]"}`}>
                    <span />
                    {item.estado === "pendiente" ? "Pendiente" : item.estado === "confirmado" ? "Confirmado" : item.estado}
                  </span>
                  <span className="text-lg text-[#6b84a3] transition-transform duration-150 group-open:rotate-180" aria-hidden="true">⌄</span>
                </summary>
                <div className="border-t border-[#edf2f8] bg-[#f8fbff] p-[18px_20px] max-[760px]:p-3.5">
                  <div className="mb-3.5 flex items-start justify-between gap-3 [&_h3]:m-0 [&_h3]:mt-1 [&_h3]:text-sm [&_h3]:font-bold [&_h3]:text-[#193d65] [&_span]:text-[9px] [&_span]:font-bold [&_span]:tracking-[.1em] [&_span]:text-[#8a9eb4]">
                    <div>
                      <span>DETALLE DEL MOVIMIENTO</span>
                      <h3>Productos trasladados</h3>
                    </div>
                    <span className="rounded bg-[#edf4fd] px-2 py-1 text-[10px]! font-bold! text-[#325b88]!">{item.pago ? "Entre tiendas · bajo pago" : "Sin pago"}</span>
                  </div>
                  <div className="rounded-lg border border-[#e5edf5] bg-white">
                    {item.lineas.map((linea) => (
                      <div className="flex items-center justify-between gap-3 border-b border-[#edf1f6] p-3 text-xs last:border-b-0" key={`${item.id}-${linea.codigo}-${linea.detalle}`}>
                        <div>
                          <strong className="block text-xs font-semibold text-[#22456c]">{linea.nombre}</strong>
                          <small className="mt-0.5 block text-[10px] text-[#8a9cae]">{linea.codigo} · {linea.detalle}</small>
                        </div>
                        <div className="text-right">
                          <span className="block text-[10px] text-[#8a9cae]">{linea.cantidad} × {dinero.format(linea.precio)}</span>
                          <strong className="block text-xs font-bold text-[#163c68]">{dinero.format(linea.cantidad * linea.precio)}</strong>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3.5 flex items-center justify-between border-t border-[#edf1f6] pt-3 text-xs text-[#5e7690]">
                    <span>Valor del traspaso <small className="block text-[10px] text-[#93a4b6]">Precio de almacén en bolivianos.</small></span>
                    <strong className="text-base font-bold text-[#12396b]">{dinero.format(total)}</strong>
                  </div>
                  {item.pago && <p className="mt-3 text-[11px] text-[#71889f]">Traspaso bajo pago; la gestión de pagos está pendiente de implementar.</p>}
                  {item.estado === "pendiente" && (
                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#edf1f6] pt-3.5 max-[760px]:flex-col max-[760px]:items-start">
                      <p className="text-xs text-[#55718e]">La recepción de este traspaso está pendiente.</p>
                      <button type="button" className="min-h-12 rounded-xl border-0 bg-hidro-azul px-[18px] py-[13px] text-sm font-bold text-white hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-hidro-azul" onClick={() => { setSeleccion(item.id); setMensaje(""); }}>
                        Confirmar recepción
                      </button>
                    </div>
                  )}
                </div>
              </details>
            );
          })}
          {visibles.length === 0 && (
            <div className="p-8 text-center [&_p]:mt-1.5 [&_p]:text-xs [&_p]:text-[#7b90a6] [&_strong]:block [&_strong]:text-sm [&_strong]:text-[#294a6d]">
              <strong>No encontramos traspasos</strong>
              <p>Prueba con otra búsqueda o cambia el filtro de estado.</p>
            </div>
          )}
        </div>
      </section>

      {seleccionado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4" onClick={() => setSeleccion(null)}>
          <div ref={dialogo} className="max-h-[calc(100dvh-2rem)] w-full max-w-[460px] overflow-y-auto overscroll-contain rounded-2xl bg-white p-7 text-center shadow-[0_20px_45px_#00000030] max-[480px]:p-5" role="dialog" aria-modal="true" aria-labelledby="history-dialog-title" onClick={(event) => event.stopPropagation()}>
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#e6f8ee] text-xl font-bold text-[#1c7b48]">✓</span>
            <h2 id="history-dialog-title" className="mb-2 mt-3.5 text-xl font-bold">Confirmar recepción</h2>
            <p className="text-sm leading-6 text-[#526b85]">¿Confirmas la recepción de <strong>{seleccionado.id}</strong> en <strong>{seleccionado.destino}</strong>?</p>
            <p className="mt-2 text-sm text-[#526b85]">Al confirmar, la mercadería se sumará al inventario de destino.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" className="rounded-[7px] border border-[#d6e2ed] bg-white px-4 py-3 text-xs font-bold text-[#556e88] hover:bg-[#f6f9fc]" onClick={() => setSeleccion(null)}>
                Cancelar
              </button>
              <button type="button" className="min-h-12 rounded-xl border-0 bg-hidro-azul px-[18px] py-[13px] text-sm font-bold text-white hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-hidro-azul" disabled={guardando} onClick={() => confirmar(seleccionado.id)}>
                {guardando ? "Confirmando…" : "Confirmar recepción"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
