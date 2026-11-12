"use client";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosProductos } from "@/lib/tipos/respuestas";
import Link from "next/link";
import Navegacion from "@/components/Navegacion";
import FormularioPrecios from "@/components/FormularioPrecios";
import CatalogoProductos from "@/components/CatalogoProductos";

export default function ProductosPage() {
  const { datos, error } = useDatos<DatosProductos>("/api/productos");
  if (error) return <main className="content" role="alert">{error}</main>;
  if (!datos) return <main className="content" aria-live="polite">Cargando información…</main>;
  const { permisos, productos } = datos;
  return <div className="shell"><Navegacion actual="productos" permisos={permisos}/><main className="main"><header className="topbar"><span><span>Inventario <span className="crumb">/</span> </span><strong>Catálogo de productos</strong></span><span className="top-tag">GESTIÓN DE INVENTARIO</span></header><div className="content"><div className="heading catalog-heading"><div><div className="eyebrow"><span /> CATÁLOGO</div><h1>Productos</h1><p>Consulta los productos y encuentra sus características.</p></div>{permisos.includes("ingresos:gestionar") && <Link href="/ingresos" className="primary catalog-add"><span aria-hidden="true">＋</span> Registrar mercadería</Link>}</div>{permisos.includes("productos:gestionar") && <FormularioPrecios productos={productos} />}<CatalogoProductos productos={productos} /><footer>HIDROMAR <span>·</span> Gestión de inventario</footer></div></main></div>;
}
