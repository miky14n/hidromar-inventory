"use client";

import { useVenta } from "@/lib/ventas/contexto";
const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export default function DialogoVenta() {
  const { confirmando, metodo, total, pendiente, setConfirmando, guardar, setAviso, aviso } = useVenta();
  return <>    {confirmando && <div className="history-dialog-backdrop"><div className="history-dialog" role="dialog" aria-modal="true" aria-labelledby="venta-confirmacion"><h2 id="venta-confirmacion">{metodo === "qr" ? "Simulación de cobro QR" : "Confirmar venta"}</h2><p>{metodo === "qr" ? "Esto es una simulación: no genera un QR bancario, no registra un cobro ni modifica el inventario." : "Se registrará el cobro en efectivo y se descontarán los productos de la tienda seleccionada."}</p><p>Total estimado: <strong>Bs {dinero.format(total)}</strong></p><div><button type="button" className="history-cancel" disabled={pendiente} onClick={() => setConfirmando(false)}>Volver</button>{metodo === "cash" ? <button type="button" className="primary" disabled={pendiente} onClick={guardar}>{pendiente ? "Registrando…" : "Confirmar venta"}</button> : <button type="button" className="primary" onClick={() => { setConfirmando(false); setAviso("Simulación completada. No se registró ningún cobro ni venta."); }}>Completar simulación</button>}</div>{aviso && <p role="status">{aviso}</p>}</div></div>}</>;
}
