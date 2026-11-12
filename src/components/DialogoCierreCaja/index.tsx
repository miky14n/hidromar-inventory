"use client";
import { useCaja } from "@/lib/caja/contexto";
const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export default function DialogoCierreCaja() {
  const { tienda, confirmando, setConfirmando, pendiente, esperado, conteo, cerrar } = useCaja();
  if (!confirmando || !tienda?.sesionId) return null;
  return <div className="history-dialog-backdrop"><div className="history-dialog" role="dialog" aria-modal="true" aria-labelledby="caja-confirmacion"><h2 id="caja-confirmacion">Confirmar cierre</h2><p>{tienda.nombre} · Efectivo esperado: <strong>Bs {dinero.format(esperado)}</strong></p><p>Efectivo contado: <strong>Bs {dinero.format(conteo ?? 0)}</strong></p><p>La diferencia definitiva se calculará con los movimientos guardados al cerrar.</p><div><button type="button" className="history-cancel" disabled={pendiente} onClick={() => setConfirmando(false)}>Volver</button><button type="button" className="primary" disabled={pendiente} onClick={cerrar}>{pendiente ? "Cerrando…" : "Confirmar cierre"}</button></div></div></div>;
}
