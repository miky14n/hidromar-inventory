"use client";
import { useCaja } from "@/lib/caja/contexto";
const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fecha = new Intl.DateTimeFormat("es-BO", { timeZone: "America/La_Paz", dateStyle: "medium", timeStyle: "short" });
export default function ResumenCaja() {
  const { tienda, esperado } = useCaja();
  return <aside className="panel transfer-summary"><span className="transfer-summary-kicker">ESTADO DE TU CAJA</span><h2>{!tienda ? "Selecciona una tienda" : tienda.sesionId ? "Caja abierta" : "Caja cerrada"}</h2>{tienda?.sesionId ? <><p className="caja-fecha">Abierta el {fecha.format(new Date(tienda.apertura!))}</p><div className="transfer-summary-row"><span>Monto inicial</span><strong>Bs {dinero.format(Number(tienda.montoInicial))}</strong></div><div className="transfer-summary-row"><span>Ingresos en efectivo</span><strong>Bs {dinero.format(Number(tienda.ingresos))}</strong></div><div className="transfer-summary-row"><span>Salidas en efectivo</span><strong>Bs {dinero.format(Number(tienda.salidas))}</strong></div><div className="transfer-summary-row"><span>Movimientos</span><strong>{tienda.cantidad}</strong></div><div className="transfer-summary-total"><span>Efectivo esperado</span><strong>Bs {dinero.format(esperado)}</strong></div></> : <p className="transfer-confirmation">{tienda ? "Abre tu caja para registrar cobros." : "El resumen aparecerá aquí."}</p>}</aside>;
}
