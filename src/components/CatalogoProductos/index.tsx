"use client";

import { useState } from "react";
import type { Producto } from "@/lib/tipos/inventario";

export default function CatalogoProductos({ productos: productosDb }: { productos: Producto[] }) {
  const [busqueda, setBusqueda] = useState("");
  const [estado, setEstado] = useState("todos");
  const texto = busqueda.trim().toLocaleLowerCase("es");
  const productos = productosDb.filter((producto) => {
    const coincide = [producto.codigo, producto.nombre, producto.detalle, producto.familia, producto.grupo].some((valor) => valor.toLocaleLowerCase("es").includes(texto));
    return coincide && (estado === "todos" || producto.activo === (estado === "activos"));
  });
  return <>

      <section className="panel catalog-panel"><div className="panel-heading catalog-panel-heading"><div><h2>Catálogo de productos</h2><p>Busca por código, nombre o característica para identificar cada producto.</p></div><span className="catalog-count">{productos.length} {productos.length === 1 ? "producto" : "productos"}</span></div>
        <div className="catalog-filters"><label className="search-field"><span className="sr-only">Buscar productos</span><span aria-hidden="true">⌕</span><input type="search" placeholder="Buscar por nombre, código o medida..." value={busqueda} onChange={(event) => setBusqueda(event.target.value)} /></label><label className="status-filter"><span className="sr-only">Filtrar por estado</span><select value={estado} onChange={(event) => setEstado(event.target.value)}><option value="todos">Todos los estados</option><option value="activos">Activos</option><option value="inactivos">Inactivos</option></select></label></div>
        <div className="product-list" aria-live="polite"><div className="product-list-head"><span>PRODUCTO</span><span>CÓDIGO</span><span>FAMILIA / GRUPO</span><span>UNIDAD</span><span>ESTADO</span></div>
          {productos.map((producto) => <article className="product-row" key={producto.id}><div className="product-name"><span className="product-icon" aria-hidden="true">▧</span><div><strong>{producto.nombre}</strong><small>{producto.detalle}</small></div></div><div className="product-cell"><span className="mobile-label">Código</span><span className="code">{producto.codigo}</span></div><div className="product-cell"><span className="mobile-label">Familia / grupo</span><span>{producto.familia}<small>{producto.grupo}</small></span></div><div className="product-cell"><span className="mobile-label">Unidad</span><span>{producto.unidad}</span></div><div className="product-cell"><span className="mobile-label">Estado</span><span className={`badge ${producto.activo ? "active" : "inactive"}`}>{producto.activo ? "Activo" : "Inactivo"}</span></div></article>)}
          {productos.length === 0 && <div className="catalog-empty"><strong>No encontramos productos</strong><p>Prueba con otro término o cambia el filtro de estado.</p></div>}
        </div><div className="catalog-note">Los productos pueden compartir código comercial. Revisa su descripción y características para diferenciarlos.</div>
      </section>
    </>;
}
