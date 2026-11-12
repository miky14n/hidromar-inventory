import type { CierreCaja } from "@/lib/tipos/caja";

const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fecha = new Intl.DateTimeFormat("es-BO", { timeZone: "America/La_Paz", dateStyle: "medium", timeStyle: "short" });

export default function HistorialCaja({ historial }: { historial: CierreCaja[] }) {
  return <section className="panel caja-historial"><div className="stock-section-heading"><div><span className="stock-section-kicker">HISTORIAL</span><h2>Últimos cierres</h2><p>Consulta los montos contados y sus diferencias.</p></div></div>{historial.length === 0 ? <p>No hay cierres registrados.</p> : historial.map((h) => { const calculado = Number(h.inicial) + Number(h.ingresos) - Number(h.salidas); return <article className="caja-cierre" key={h.id}><div><strong>{h.tienda}</strong><small>Cierre #{h.id} · Usuario #{h.responsable} · {fecha.format(new Date(h.cierre))}</small></div><div><span>Esperado: Bs {dinero.format(calculado)}</span><span>Contado: Bs {dinero.format(Number(h.contado))}</span><strong>Diferencia: Bs {dinero.format(Number(h.contado) - calculado)}</strong></div></article>; })}</section>;
}
