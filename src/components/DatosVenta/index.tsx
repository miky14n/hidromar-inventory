"use client";
import ListaProductosVenta from "@/components/ListaProductosVenta";
import SelectorProducto from "@/components/SelectorProducto";
import { useVenta } from "@/lib/ventas/contexto";
export default function DatosVenta() {
  const { tienda, setTienda, tipo, setTipo, lineas, setLineas, setClave, setAviso, tiendas, puedePrecioMayorista, productos, existencias, precios } = useVenta();
  return <><section className="panel transfer-main"><div className="transfer-section"><div className="section-title"><div className="section-number">01</div><div><h2>Tienda y productos</h2><p>Solo se muestran productos disponibles con precio vigente.</p></div></div>
      <div className="grid"><label className="transfer-field"><span>Tienda</span><select value={tienda} onChange={(e) => { setTienda(e.target.value); setLineas([]); setClave(""); }}><option value="">Selecciona una tienda</option>{tiendas.map((u) => <option key={u.id} value={u.id}>{u.nombre}</option>)}</select></label>
      <label className="transfer-field"><span>Tipo de precio</span><select value={tipo} onChange={(e) => { setTipo(e.target.value as "public" | "wholesale"); }}><option value="public">Público</option>{puedePrecioMayorista && <option value="wholesale">Mayorista</option>}</select></label></div>
      <SelectorProducto key={`${tienda}:${tipo}`} tienda={tienda} tipo={tipo} productos={productos} existencias={existencias} precios={precios} lineas={lineas} alAgregar={(linea) => { setLineas((actual) => [...actual, linea]); setClave(""); setAviso(""); }} />
      <ListaProductosVenta />
    </div></section></>;
}
