"use client";
import { useCaja } from "@/lib/caja/contexto";
const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fecha = new Intl.DateTimeFormat("es-BO", { timeZone: "America/La_Paz", dateStyle: "medium", timeStyle: "short" });
export default function MovimientosCaja() {
  const { tienda } = useCaja();
  if (!tienda?.sesionId) return null;
  return <section className="panel caja-historial"><div className="stock-section-heading"><div><span className="stock-section-kicker">MOVIMIENTOS</span><h2>Tu caja abierta</h2><p>Cobros asociados a esta sesión.</p></div></div>{tienda.movimientos.length === 0 ? <p>Aún no hay movimientos.</p> : tienda.movimientos.map((m) => <article className="caja-cierre" key={m.id}><div><strong>{m.direccion === "in" ? "Ingreso" : "Salida"} · Operación #{m.operacion}</strong><small>{fecha.format(new Date(m.fecha))}</small></div><strong>Bs {dinero.format(Number(m.monto))}</strong></article>)}</section>;
}
