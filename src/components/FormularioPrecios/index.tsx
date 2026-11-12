"use client";
import { useActionState } from "react";
import type { Producto } from "@/lib/tipos/inventario";
import { actualizarPrecios } from "@/lib/api/productos";
export default function FormularioPrecios({ productos: productosDb }: { productos: Producto[] }) {
 const [resultado, accion, guardando] = useActionState(actualizarPrecios, { ok: false, mensaje: "" });
 return <details className="panel" style={{ padding: "1rem", marginBottom: "1rem" }}><summary>Actualizar precios de venta</summary><form action={accion} className="grid"><label className="field"><span>Producto</span><select name="producto_id" required defaultValue=""><option value="">Selecciona un producto</option>{productosDb.filter((p) => p.activo).map((p) => <option key={p.id} value={p.id}>{p.codigo} · {p.nombre} · {p.detalle}</option>)}</select></label><label className="field"><span>Precio público (Bs)</span><input name="public" type="number" min="0" step="0.0001"/></label><label className="field"><span>Precio mayorista (Bs)</span><input name="wholesale" type="number" min="0" step="0.0001"/></label><button type="submit" className="primary" disabled={guardando}>{guardando ? "Guardando…" : "Guardar precios"}</button>{resultado.mensaje && <p role="status">{resultado.mensaje}</p>}</form></details>;
}
