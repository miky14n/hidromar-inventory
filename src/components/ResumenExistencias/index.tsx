"use client";
import { useExistencias } from "@/lib/inventario/contexto";
export default function ResumenExistencias() { const { productos, sinExistencias, lugaresVisibles } = useExistencias(); return <section className="stock-overview" aria-label="Resumen de resultados">
        <div className="stock-overview-intro"><span className="stock-overview-kicker">RESUMEN DE EXISTENCIAS</span><strong>Tu inventario<br />de un vistazo<span>.</span></strong><small>Según los filtros seleccionados</small><span className="stock-overview-art" aria-hidden="true">▦</span></div>
        <div className="stock-stat"><span className="stock-stat-icon">▦</span><div><span>Productos mostrados</span><strong>{productos.length.toString().padStart(2, "0")}</strong><small>En los resultados</small></div></div>
        <div className="stock-stat"><span className="stock-stat-icon location-icon">⌂</span><div><span>Ubicaciones</span><strong>{lugaresVisibles.toString().padStart(2, "0")}</strong><small>Con registros visibles</small></div></div>
        <div className="stock-stat"><span className="stock-stat-icon empty-icon">○</span><div><span>Sin existencias</span><strong>{sinExistencias.toString().padStart(2, "0")}</strong><small>Productos con saldo cero</small></div></div>
      </section>; }
