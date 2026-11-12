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
    iniciarTransicion(async () => { const resultado = await confirmarTraspaso(id); setMensaje(resultado.mensaje); if (resultado.ok) { setSeleccion(null); router.refresh(); } });
  }
  return <>
    <section className="panel history-panel"><div className="stock-section-heading"><div><span className="stock-section-kicker">REGISTRO DE MOVIMIENTOS</span><h2>Todos los traspasos</h2><p>Despliega un movimiento para consultar sus productos.</p></div><span className="stock-result-count"><span /> {visibles.length} {visibles.length === 1 ? "resultado" : "resultados"}</span></div>
      <div className="stock-filter-bar"><label className="stock-search"><span className="sr-only">Buscar traspasos</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4.5 4.5"/></svg><input type="search" placeholder="Buscar por número, ubicación o producto..." value={busqueda} onChange={(event) => setBusqueda(event.target.value)} /></label><label className="stock-select"><span className="sr-only">Filtrar por estado</span><select value={estado} onChange={(event) => setEstado(event.target.value)}><option value="todos">Todos los estados</option><option value="pendiente">Pendientes</option><option value="confirmado">Confirmados</option></select></label></div>
      {mensaje && <div className="history-feedback" role="status">{mensaje}</div>}
      <div className="history-list" aria-live="polite">{visibles.map((item) => { const total = item.lineas.reduce((suma, linea) => suma + linea.cantidad * linea.precio, 0); return <details className="history-item" key={item.id}><summary className="history-summary"><span className="history-icon" aria-hidden="true">↔</span><span className="history-ident"><strong>{item.id}</strong><small>{item.fecha} · {item.lineas.length} {item.lineas.length === 1 ? "producto" : "productos"}</small></span><span className="history-route"><small>ORIGEN → DESTINO</small><strong>{item.origen} <span>→</span> {item.destino}</strong></span><span className={`history-state ${item.estado}`}><span />{item.estado === "pendiente" ? "Pendiente" : item.estado === "confirmado" ? "Confirmado" : item.estado}</span><span className="history-chevron" aria-hidden="true">⌄</span></summary><div className="history-detail"><div className="history-detail-top"><div><span>DETALLE DEL MOVIMIENTO</span><h3>Productos trasladados</h3></div><span className="history-mode">{item.pago ? "Entre tiendas · bajo pago" : "Sin pago"}</span></div><div className="history-lines">{item.lineas.map((linea) => <div className="history-line" key={`${item.id}-${linea.codigo}-${linea.detalle}`}><div><strong>{linea.nombre}</strong><small>{linea.codigo} · {linea.detalle}</small></div><div className="history-line-price"><span>{linea.cantidad} × {dinero.format(linea.precio)}</span><strong>{dinero.format(linea.cantidad * linea.precio)}</strong></div></div>)}</div><div className="history-detail-footer"><span>Valor del traspaso <small>Precio de almacén en bolivianos.</small></span><strong>{dinero.format(total)}</strong></div>{item.pago && <p className="history-payment-note">Traspaso bajo pago; la gestión de pagos está pendiente de implementar.</p>}{item.estado === "pendiente" && <div className="history-confirm-row"><p>La recepción de este traspaso está pendiente.</p><button type="button" className="primary" onClick={() => { setSeleccion(item.id); setMensaje(""); }}>Confirmar recepción</button></div>}</div></details>; })}{visibles.length === 0 && <div className="catalog-empty"><strong>No encontramos traspasos</strong><p>Prueba con otra búsqueda o cambia el filtro de estado.</p></div>}</div>
    </section>
    {seleccionado && <div className="history-dialog-backdrop" onClick={() => setSeleccion(null)}><div ref={dialogo} className="history-dialog" role="dialog" aria-modal="true" aria-labelledby="history-dialog-title" onClick={(event) => event.stopPropagation()}><span className="history-dialog-icon">✓</span><h2 id="history-dialog-title">Confirmar recepción</h2><p>¿Confirmas la recepción de <strong>{seleccionado.id}</strong> en <strong>{seleccionado.destino}</strong>?</p><p className="history-dialog-note">Al confirmar, la mercadería se sumará al inventario de destino.</p><div><button type="button" className="history-cancel" onClick={() => setSeleccion(null)}>Cancelar</button><button type="button" className="primary" disabled={guardando} onClick={() => confirmar(seleccionado.id)}>{guardando ? "Confirmando…" : "Confirmar recepción"}</button></div></div></div>}
  </>;
}
