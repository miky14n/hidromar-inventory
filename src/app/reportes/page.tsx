"use client";
import { useState, type FormEvent } from "react";
import Navegacion from "@/components/Navegacion";
import GraficoBarras from "@/components/GraficoBarras";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosReportes } from "@/lib/tipos/reportes";

const dinero = (valor: string) => Number(valor).toLocaleString("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fecha = (valor: string) => new Date(valor).toLocaleString("es-BO", { timeZone: "America/La_Paz", dateStyle: "medium", timeStyle: "short" });

export default function ReportesPage() {
  const [filtros, setFiltros] = useState("");
  const [errorFiltro, setErrorFiltro] = useState("");
  const [rangoPersonalizado, setRangoPersonalizado] = useState(false);
  const [paginaVentas, setPaginaVentas] = useState(1);
  const [paginaInventario, setPaginaInventario] = useState(1);
  const parametros = new URLSearchParams(filtros);
  parametros.set("ventas", String(paginaVentas)); parametros.set("inventario", String(paginaInventario));
  const { datos, error } = useDatos<DatosReportes>(`/api/reportes?${parametros}`);
  function aplicar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = new FormData(evento.currentTarget);
    const desde = String(formulario.get("desde") || ""), hasta = String(formulario.get("hasta") || "");
    if (rangoPersonalizado && (!desde || !hasta)) { setErrorFiltro("Selecciona las dos fechas del rango personalizado."); return; }
    if (desde && hasta && desde > hasta) { setErrorFiltro("La fecha inicial debe ser anterior o igual a la fecha final."); return; }
    setErrorFiltro("");
    const p = new URLSearchParams();
    for (const nombre of ["ubicacion", "vendedor", ...(rangoPersonalizado ? ["desde", "hasta"] : ["periodo"])]) { const valor = String(formulario.get(nombre) || "").trim(); if (valor) p.set(nombre, valor); }
    setPaginaVentas(1); setPaginaInventario(1); setFiltros(p.toString());
  }
  if (error) return <main className="content" role="alert">{error}</main>;
  if (!datos) return <main className="content" aria-live="polite">Cargando reportes…</main>;
  const { reportes: r, permisos } = datos;
  return <div className="shell"><Navegacion actual="reportes" permisos={permisos}/><main className="main"><header className="topbar"><span>Hidromar <span className="crumb">/</span> <strong>Reportes</strong></span><span className="top-tag">ANÁLISIS DEL NEGOCIO</span></header><div className="content report-content">
    <div className="report-heading"><div><div className="eyebrow"><span/> INFORMACIÓN PARA DECIDIR</div><h1>Reportes</h1><p>Consulta las ventas y el estado actual de tus existencias.</p></div><span className="report-private">◈ Acceso administrativo</span></div>
    <form className="report-filters" onSubmit={aplicar}><div className="report-filter-title"><div><strong>Personaliza tu consulta</strong><p>Las fechas y el vendedor se aplican a las ventas. La ubicación se aplica a ambos reportes.</p></div></div>{errorFiltro && <p role="alert" className="report-filter-error">{errorFiltro}</p>}<div className="report-filter-fields"><label>Período<select name="periodo" disabled={rangoPersonalizado} defaultValue="todos"><option value="todos">Todo el historial</option><option value="dia">Hoy</option><option value="semana">Esta semana</option><option value="mes">Este mes</option><option value="trimestre">Este trimestre</option><option value="semestre">Este semestre</option><option value="anio">Este año</option></select></label><label>Ubicación<select name="ubicacion"><option value="">Todas las ubicaciones</option>{r.ubicaciones.map(u => <option key={u.id} value={u.id}>{u.nombre}</option>)}</select></label><label>Nombre del vendedor<input name="vendedor" type="search" maxLength={100} placeholder="Buscar por nombre" /></label><button className="primary" type="submit">Aplicar filtros</button></div><label className="report-custom-toggle"><input type="checkbox" checked={rangoPersonalizado} onChange={e => { setRangoPersonalizado(e.target.checked); setErrorFiltro(""); }} /> Usar un rango de fechas personalizado</label>{rangoPersonalizado && <div className="report-date-range"><label>Desde<input type="date" name="desde" required /></label><label>Hasta<input type="date" name="hasta" required /></label></div>}</form>
    <div className="report-stats"><div><span>VENTAS CONFIRMADAS</span><strong>{r.resumen.cantidad}</strong><small>En el período y filtros seleccionados</small></div><div><span>IMPORTE VENDIDO</span><strong>Bs {dinero(r.resumen.total)}</strong><small>Total de ventas confirmadas</small></div><div><span>EXISTENCIAS</span><strong>{r.inventario[0]?.filas ?? (paginaInventario === 1 ? 0 : "—")}</strong><small>Productos por ubicación con movimientos</small></div></div>
    <div className="report-charts"><GraficoBarras titulo="Ventas por ubicación" descripcion="Importe vendido en las 10 ubicaciones con mayores ventas." datos={r.porUbicacion}/><GraficoBarras titulo="Cobros por medio de pago" descripcion="Pagos confirmados de las ventas seleccionadas." datos={r.porPago}/></div>
    <section className="report-panel"><div className="report-panel-head"><div><span className="report-kicker">COMERCIAL</span><h2>Detalle de ventas</h2><p>Operaciones confirmadas, ordenadas de la más reciente a la más antigua.</p></div><span className="report-badge">Bs · BOLIVIANOS</span></div><div className="report-list">{r.ventas.length === 0 ? <p className="report-empty">No hay ventas para esta selección.</p> : r.ventas.map(v => <article className="report-row" key={v.id}><div className="report-row-main"><span className="report-symbol">↗</span><div><strong>Venta #{v.id}</strong><small>{fecha(v.fecha)} · {v.ubicacion}</small></div></div><div className="report-row-meta"><span>{v.vendedor}</span><span>{v.metodos}</span><strong>Bs {dinero(v.total)}</strong></div></article>)}</div><div className="report-pagination"><button type="button" disabled={paginaVentas === 1} onClick={() => setPaginaVentas(n => n-1)}>← Anterior</button><span>Página {paginaVentas}</span><button type="button" disabled={paginaVentas * 50 >= r.resumen.cantidad} onClick={() => setPaginaVentas(n => n+1)}>Siguiente →</button></div></section>
    <section className="report-panel"><div className="report-panel-head"><div><span className="report-kicker">INVENTARIO</span><h2>Existencias por ubicación</h2><p>Saldo actual, incluyendo salidas de traspasos pendientes de recepción.</p></div><span className="report-badge">SALDO ACTUAL</span></div><div className="report-list">{r.inventario.length === 0 ? <p className="report-empty">No hay movimientos de inventario para esta selección.</p> : r.inventario.map(i => <article className="report-row" key={`${i.id}-${i.ubicacionId}`}><div className="report-row-main"><span className="report-symbol stock">▦</span><div><strong>{i.producto}</strong><small>{i.codigo ? `Código ${i.codigo} · ` : ""}{i.ubicacion}</small></div></div><div className="report-row-meta"><strong>{Number(i.cantidad).toLocaleString("es-BO", { maximumFractionDigits: 4 })} {i.unidad}</strong></div></article>)}</div><div className="report-pagination"><button type="button" disabled={paginaInventario === 1} onClick={() => setPaginaInventario(n => n-1)}>← Anterior</button><span>Página {paginaInventario}</span><button type="button" disabled={paginaInventario * 50 >= (r.inventario[0]?.filas ?? 0)} onClick={() => setPaginaInventario(n => n+1)}>Siguiente →</button></div></section><footer>HIDROMAR <span>·</span> Gestión de inventario</footer>
  </div></main></div>;
}
