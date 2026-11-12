type Dato = { nombre: string; total: string };
export default function GraficoBarras({ titulo, descripcion, datos }: { titulo: string; descripcion: string; datos: Dato[] }) {
  const maximo = Math.max(0, ...datos.map(d => Number(d.total)));
  return <section className="report-panel report-chart"><div className="report-panel-head"><div><span className="report-kicker">ANÁLISIS</span><h2>{titulo}</h2><p>{descripcion}</p></div></div>{datos.length === 0 ? <p className="report-empty">No hay datos para mostrar con estos filtros.</p> : <div className="report-bars">{datos.map((d, i) => <div className="report-bar" key={`${d.nombre}-${i}`}><div className="report-bar-label"><span>{d.nombre}</span><strong>Bs {Number(d.total).toLocaleString("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong></div><div className="report-bar-track"><div style={{ width: `${maximo > 0 ? Math.max(0, Number(d.total)) / maximo * 100 : 0}%` }} /></div></div>)}</div>}</section>;
}
