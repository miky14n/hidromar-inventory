"use client";
import Link from "next/link";
import { useVenta } from "@/lib/ventas/contexto";
export default function AvisosVenta() {
  const { tiendas, tienda, metodo, cajaAbierta } = useVenta();
  return <>    {tiendas.length === 0 && <div className="notice">No hay tiendas activas. Un administrador debe registrar una tienda para comenzar.</div>}
    {tienda && metodo === "cash" && !cajaAbierta && <div className="notice"><span className="notice-icon">i</span><div><strong>Tu caja está cerrada en esta tienda.</strong><p>Antes de confirmar una venta en efectivo, <Link href="/caja">abre tu caja</Link>.</p></div></div>}
</>;
}
