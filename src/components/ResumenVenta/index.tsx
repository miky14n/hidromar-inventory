"use client";

import { useVenta } from "@/lib/ventas/contexto";
const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export default function ResumenVenta() {
  const { tiendas, tienda, lineas, metodo, setMetodo, total, pendiente, cajaAbierta, setAviso, setConfirmando, aviso } = useVenta();
  return <><aside className="panel transfer-summary"><span className="transfer-summary-kicker">RESUMEN DE VENTA</span><h2>Confirma el cobro</h2><div className="transfer-summary-row"><span>Tienda</span><strong>{tiendas.find((u) => u.id === tienda)?.nombre ?? "Sin seleccionar"}</strong></div><div className="transfer-summary-row"><span>Productos</span><strong>{lineas.length}</strong></div><label className="transfer-field"><span>Medio de pago</span><select value={metodo} onChange={(e) => setMetodo(e.target.value as "cash" | "qr")}><option value="cash">Efectivo</option><option value="qr">QR · simulación</option></select></label><div className="transfer-summary-total"><span>Total estimado <small>Bolivianos</small></span><strong>Bs {dinero.format(total)}</strong></div><p className="transfer-confirmation">Para vender en efectivo abre tu caja en esta tienda. El QR es una simulación sin conexión bancaria.</p><button type="button" className="primary transfer-review" disabled={!tienda || !lineas.length || pendiente || (metodo === "cash" && !cajaAbierta)} onClick={() => { setAviso(""); setConfirmando(true); }}>Revisar venta →</button>{aviso && <p role="status" className="feedback">{aviso}</p>}</aside></>;
}
