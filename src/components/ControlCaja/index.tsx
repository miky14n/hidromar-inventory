"use client";
import { useCaja } from "@/lib/caja/contexto";
const dinero = new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export default function ControlCaja() {
  const { tiendas, tiendaId, tienda, inicial, setInicial, contado, setContado, mensaje, setConfirmando, pendiente, esperado, conteo, cambiarTienda, abrir } = useCaja();
  return <section className="panel transfer-main"><div className="transfer-section"><div className="section-title"><div className="section-number">01</div><div><h2>Selecciona una tienda</h2><p>Consulta el estado de su caja.</p></div></div>
    <label className="transfer-field"><span>Tienda</span><select value={tiendaId} onChange={(e) => cambiarTienda(e.target.value)}><option value="">Selecciona una tienda</option>{tiendas.map((t) => <option key={t.id} value={t.id}>{t.nombre}</option>)}</select></label>
    {tienda && !tienda.sesionId && <div className="caja-bloque"><div className="section-title"><div className="section-number">02</div><div><h2>Abrir caja</h2><p>Registra el efectivo disponible al comenzar.</p></div></div><label className="transfer-field"><span>Monto inicial (Bs)</span><input type="number" min="0" step="0.01" value={inicial} onChange={(e) => setInicial(e.target.value)} placeholder="0,00"/></label><button type="button" className="primary caja-accion" disabled={pendiente || inicial.trim() === ""} onClick={abrir}>{pendiente ? "Abriendo…" : "Abrir caja"}</button></div>}
    {tienda?.sesionId && <div className="caja-bloque"><div className="section-title"><div className="section-number">02</div><div><h2>Cerrar caja</h2><p>Cuenta el efectivo y registra el monto encontrado.</p></div></div><label className="transfer-field"><span>Efectivo contado (Bs)</span><input type="number" min="0" step="0.01" value={contado} onChange={(e) => setContado(e.target.value)} placeholder="0,00"/></label>{conteo !== null && <p className="caja-diferencia">Diferencia estimada: <strong>Bs {dinero.format(conteo - esperado)}</strong></p>}<button type="button" className="primary caja-accion" disabled={pendiente || conteo === null} onClick={() => setConfirmando(true)}>Revisar cierre</button></div>}
    {mensaje && <p className="feedback" role="status">{mensaje}</p>}
  </div></section>;
}
