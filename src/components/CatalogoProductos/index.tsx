"use client";

import { useEffect, useState } from "react";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosProductos, ProductoCatalogo } from "@/lib/tipos/respuestas";
import { enviar, type Resultado } from "@/lib/api/cliente";
import type { Permiso } from "@/lib/tipos/permisos";
import FormularioPrecios from "@/components/FormularioPrecios";

const control = "min-h-11 w-full rounded-xl border border-[#cbdbe9] bg-white px-3 text-sm text-[#172e4c] outline-none focus:border-hidro-azul focus:ring-2 focus:ring-[#0759bd33]";
const moneda = (valor: string | null) => valor === null ? "Pendiente" : `Bs ${new Intl.NumberFormat("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(Number(valor))}`;

const camposEdicion = [
  ["nombre", "Nombre"], ["codigo", "Código"], ["marca", "Marca"], ["modelo", "Modelo / serie"],
  ["material", "Material"], ["medida", "Medida o tamaño"], ["familia", "Familia"], ["grupo", "Grupo"],
  ["subgrupo", "Subgrupo"], ["unidad", "Unidad de inventario"], ["potencia", "Potencia (HP)"],
  ["voltaje", "Voltaje"], ["fases", "Fases"], ["entrada", "Medida de entrada"], ["salida", "Medida de salida"],
] as const;

function AjustarExistencias({ producto, ubicaciones }: { producto: ProductoCatalogo; ubicaciones: DatosProductos["ubicacionesAjuste"] }) {
  const [estado, setEstado] = useState<Resultado>();
  const [guardando, setGuardando] = useState(false);

  async function ajustar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (guardando) return;
    const boton = (event.nativeEvent as SubmitEvent).submitter;
    if (!(boton instanceof HTMLButtonElement)) return;
    const datos = new FormData(event.currentTarget, boton);
    setGuardando(true);
    setEstado(await enviar("/api/productos", "POST", datos));
    setGuardando(false);
  }

  if (!producto.unidad) return <p className="text-sm text-amber-800">Guarda la unidad de inventario en la ficha para habilitar el ajuste de existencias.</p>;
  if (!ubicaciones.length) return <p className="text-sm text-amber-800">No hay tiendas o almacenes activos para ajustar existencias.</p>;
  return (
    <form onSubmit={ajustar} className="space-y-3" aria-label="Ajustar existencias">
      <input type="hidden" name="producto_id" value={producto.id} />
      <fieldset disabled={guardando} className="grid items-end gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <label className="flex min-w-0 flex-col gap-1 text-sm font-semibold">
          Tienda o almacén
          <select className={control} name="ubicacion_id" defaultValue="" required>
            <option value="" disabled>Selecciona una ubicación</option>
            {ubicaciones.map((ubicacion) => <option key={ubicacion.id} value={ubicacion.id}>{ubicacion.nombre}</option>)}
          </select>
        </label>
        <label className="flex min-w-0 flex-col gap-1 text-sm font-semibold">
          Cantidad ({producto.unidad})
          <input className={control} name="cantidad" type="number" min="0.0001" step="0.0001" defaultValue="1" required />
        </label>
        <div className="flex gap-2">
          <button type="submit" name="sentido" value="sumar" aria-label="Sumar existencias" className="min-h-11 min-w-11 rounded-xl bg-hidro-azul px-3 text-xl font-bold text-white disabled:opacity-50">+</button>
          <button type="submit" name="sentido" value="restar" aria-label="Restar existencias" className="min-h-11 min-w-11 rounded-xl border border-[#cbdbe9] px-3 text-xl font-bold text-[#172e4c] disabled:opacity-50">−</button>
        </div>
      </fieldset>
      {guardando && <p role="status" className="text-sm">Guardando ajuste…</p>}
      {!guardando && estado && <p role="status" className={estado.ok ? "text-sm text-green-800" : "text-sm text-red-800"}>{estado.mensaje}</p>}
    </form>
  );
}

function EditarFicha({ producto, ubicaciones }: { producto: ProductoCatalogo; ubicaciones?: DatosProductos["ubicacionesAjuste"] }) {
  const [filas, setFilas] = useState(() => producto.caracteristicas.map((item, id) => ({ ...item, id })));
  const [resultado, setResultado] = useState<Resultado>();
  const [guardando, setGuardando] = useState(false);

  async function guardar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (guardando) return;
    const datos = new FormData(event.currentTarget);
    setGuardando(true);
    setResultado(await enviar("/api/productos", "PATCH", datos));
    setGuardando(false);
  }

  return (
    <details className="mb-4 rounded-xl border border-[#dce6f0] bg-white p-4">
      <summary className="cursor-pointer py-2 font-bold text-hidro-texto">Editar ficha del producto</summary>
      <form onSubmit={guardar} className="mt-4 space-y-4">
        <input type="hidden" name="producto_id" value={producto.id} />
        <fieldset disabled={guardando} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {camposEdicion.map(([campo, etiqueta]) => (
            <label key={campo} className="flex min-w-0 flex-col gap-1 text-sm font-semibold">
              {etiqueta}
              <input className={control} name={campo} defaultValue={producto[campo] ?? ""} required={campo === "nombre"}
                maxLength={150} inputMode={campo === "potencia" ? "decimal" : undefined} />
            </label>
          ))}
        </fieldset>
        <fieldset disabled={guardando} className="space-y-2">
          <legend className="font-semibold">Características adicionales</legend>
          {filas.map((fila) => (
            <div key={fila.id} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
              <input className={control} name="caracteristica_nombre" aria-label="Nombre de característica" defaultValue={fila.nombre} maxLength={150} />
              <input className={control} name="caracteristica_valor" aria-label="Valor de característica" defaultValue={fila.valor} maxLength={500} />
              <button type="button" className="min-h-11 px-2 text-sm text-red-800" onClick={() => setFilas((actuales) => actuales.filter((item) => item.id !== fila.id))}>Quitar</button>
            </div>
          ))}
          <button type="button" disabled={filas.length >= 100} className="min-h-11 text-sm font-semibold text-hidro-azul"
            onClick={() => setFilas((actuales) => [...actuales, { id: (actuales.at(-1)?.id ?? -1) + 1, nombre: "", valor: "" }])}>Agregar característica</button>
        </fieldset>
        <button className="min-h-11 rounded-xl bg-hidro-azul px-4 font-semibold text-white disabled:opacity-50" disabled={guardando}>{guardando ? "Guardando…" : "Guardar ficha"}</button>
        {resultado && <p role="status" className={resultado.ok ? "text-sm text-green-800" : "text-sm text-red-800"}>{resultado.mensaje}</p>}
      </form>
      {producto.activo && ubicaciones && (
        <div className="mt-5 space-y-3 border-t border-[#dce6f0] pt-4">
          <h4 className="font-bold text-hidro-texto">Ajustar existencias</h4>
          <AjustarExistencias producto={producto} ubicaciones={ubicaciones} />
        </div>
      )}
    </details>
  );
}

export default function CatalogoProductos({ permisos }: { permisos: Permiso[] }) {
  const [busqueda, setBusqueda] = useState("");
  const [busquedaAplicada, setBusquedaAplicada] = useState("");
  const [grupo, setGrupo] = useState("");
  const [subgrupo, setSubgrupo] = useState("");
  const [marca, setMarca] = useState("");
  const [filtrosAplicados, setFiltrosAplicados] = useState({ grupo: "", subgrupo: "", marca: "" });
  const [estado, setEstado] = useState("");
  const [pendiente, setPendiente] = useState("");
  const [orden, setOrden] = useState("nombre");
  const [pagina, setPagina] = useState(1);
  useEffect(() => {
    const timer = window.setTimeout(() => { setBusquedaAplicada(busqueda); setFiltrosAplicados({ grupo, subgrupo, marca }); }, 300);
    return () => window.clearTimeout(timer);
  }, [busqueda, grupo, subgrupo, marca]);
  const params = new URLSearchParams({ busqueda: busquedaAplicada, ...filtrosAplicados, estado, pendiente, orden, pagina: String(pagina) });
  const { datos, error } = useDatos<DatosProductos>(`/api/productos?${params}`);
  const total = datos?.total ?? 0;
  const paginas = Math.max(1, Math.ceil(total / 12));
  const textoFiltro = (cambiar: (valor: string) => void) => (event: React.ChangeEvent<HTMLInputElement>) => { cambiar(event.target.value); setPagina(1); };
  const cambiarFiltro = (cambiar: (valor: string) => void) => (event: React.ChangeEvent<HTMLSelectElement>) => { cambiar(event.target.value); setPagina(1); };

  return (
    <section className="mb-5 rounded-[20px] border border-[#dce6f0] bg-white p-5 shadow-[0_8px_24px_#183c5b0b] sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h2 className="text-xl font-bold text-[#172e4c]">Catálogo de productos</h2><p className="mt-1 text-sm text-[#526b85]">Busca y compara las características de cada producto.</p></div>
        <span className="rounded-full bg-[#eef4fa] px-3 py-1.5 text-xs font-bold text-[#315b86]">{total} resultados</span>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="sm:col-span-2"><span className="mb-1 block text-xs font-semibold text-[#526b85]">Buscar por producto, código o característica</span><input className={control} type="search" value={busqueda} onChange={textoFiltro(setBusqueda)} placeholder="Ej. bomba, código, medida..." /></label>
        <label><span className="mb-1 block text-xs font-semibold text-[#526b85]">Grupo</span><input className={control} value={grupo} onChange={textoFiltro(setGrupo)} placeholder="Todos los grupos" /></label>
        <label><span className="mb-1 block text-xs font-semibold text-[#526b85]">Subgrupo</span><input className={control} value={subgrupo} onChange={textoFiltro(setSubgrupo)} placeholder="Todos los subgrupos" /></label>
        <label><span className="mb-1 block text-xs font-semibold text-[#526b85]">Marca</span><input className={control} value={marca} onChange={textoFiltro(setMarca)} placeholder="Todas las marcas" /></label>
        <label><span className="mb-1 block text-xs font-semibold text-[#526b85]">Estado</span><select className={control} value={estado} onChange={cambiarFiltro(setEstado)}><option value="">Todos</option><option value="activo">Activos</option><option value="inactivo">Inactivos</option></select></label>
        <label><span className="mb-1 block text-xs font-semibold text-[#526b85]">Datos pendientes</span><select className={control} value={pendiente} onChange={cambiarFiltro(setPendiente)}><option value="">Todos</option><option value="unidad">Unidad pendiente</option><option value="clasificacion">Clasificación pendiente</option></select></label>
        <label><span className="mb-1 block text-xs font-semibold text-[#526b85]">Ordenar por</span><select className={control} value={orden} onChange={cambiarFiltro(setOrden)}><option value="nombre">Tipo de producto</option><option value="codigo">Código</option><option value="marca">Marca</option></select></label>
      </div>
      {error && <p className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-800" role="alert">{error}</p>}
      {!datos && !error && <p className="mt-5 text-sm text-[#526b85]" role="status">Cargando productos…</p>}
      {datos && (
        <>
          <div className="mt-5 space-y-3" aria-live="polite">
            {datos.productos.map((producto) => (
              <details key={producto.id} className="group overflow-hidden rounded-xl border border-[#dce6f0] bg-white">
                <summary className="cursor-pointer list-none p-4 hover:bg-[#f8fbff] focus-visible:outline-2 focus-visible:outline-hidro-azul [&::-webkit-details-marker]:hidden">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2"><h3 className="break-words text-base font-bold text-[#172e4c]">{producto.nombre}</h3><span className="rounded-md bg-[#eef4fa] px-2 py-1 text-xs font-semibold text-[#315b86]">{producto.codigo || "Sin código"}</span></div>
                      <p className="mt-2 break-words text-sm leading-6 text-[#526b85]">{producto.detalle || "Características sin especificar"}</p>
                      <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
                        <span className={producto.activo ? "rounded-full bg-[#e6f7ee] px-2 py-1 text-[#1c7446]" : "rounded-full bg-[#f4f6f8] px-2 py-1 text-[#526b85]"}>{producto.activo ? "Activo" : "Inactivo"}</span>
                        {!producto.unidad && <span className="rounded-full bg-amber-50 px-2 py-1 text-amber-800">Unidad pendiente</span>}
                        {!producto.subgrupo && <span className="rounded-full bg-amber-50 px-2 py-1 text-amber-800">Clasificación pendiente</span>}
                      </div>
                    </div>
                    <div className="text-right"><span className="block text-xs text-[#526b85]">Precio público</span><strong className="mt-1 block whitespace-nowrap text-sm text-[#123a70]">{moneda(producto.precioPublico)}</strong><span className="mt-2 block text-xs font-semibold text-hidro-azul">Ver detalle <span aria-hidden="true">⌄</span></span></div>
                  </div>
                </summary>
                <div className="border-t border-[#e5edf5] bg-[#f8fbff] p-4">
                  <div className="grid gap-5 md:grid-cols-3">
                    <div><h4 className="font-bold text-[#172e4c]">Características</h4><dl className="mt-2 space-y-1 text-sm leading-6 text-[#526b85]">
                      {([["Marca", producto.marca], ["Modelo / serie", producto.modelo], ["Material", producto.material], ["Medida", producto.medida], ["Potencia", producto.potencia ? `${producto.potencia} HP` : null], ["Voltaje", producto.voltaje], ["Grupo", producto.grupo], ["Subgrupo", producto.subgrupo], ["Unidad", producto.unidad]] as const).map(([label, valor]) => <div key={label}><dt className="inline font-semibold">{label}: </dt><dd className="inline break-words">{valor || "Pendiente"}</dd></div>)}
                      {producto.caracteristicas.map((item) => <div key={item.nombre}><dt className="inline font-semibold">{item.nombre}: </dt><dd className="inline break-words">{item.valor}</dd></div>)}
                    </dl></div>
                    <div><h4 className="font-bold text-[#172e4c]">Existencias por ubicación</h4>{!producto.unidad && <p className="mt-2 text-sm text-amber-800">Unidad pendiente de confirmar. Las cantidades requieren revisión.</p>}{producto.saldos.length ? <ul className="mt-2 space-y-2 text-sm text-[#526b85]">{producto.saldos.map((saldo) => <li key={saldo.ubicacion} className="flex justify-between gap-2"><span>{saldo.ubicacion}</span><strong className="whitespace-nowrap text-[#172e4c]">{Number(saldo.cantidad).toLocaleString("es-BO")} {producto.unidad || "(unidad pendiente)"}</strong></li>)}</ul> : <p className="mt-2 text-sm text-[#526b85]">Sin movimientos registrados.</p>}</div>
                    <div><h4 className="font-bold text-[#172e4c]">Información comercial</h4><dl className="mt-2 space-y-2 text-sm text-[#526b85]"><div><dt className="inline">Precio público: </dt><dd className="inline font-semibold text-[#172e4c]">{moneda(producto.precioPublico)}</dd></div>{permisos.includes("costos:ver") && <><div><dt className="inline">Precio mayorista: </dt><dd className="inline font-semibold text-[#172e4c]">{moneda(producto.precioMayorista)}</dd></div><div><dt className="inline">Último costo: </dt><dd className="inline font-semibold text-[#172e4c]">{moneda(producto.costo)}</dd></div><div><dt className="inline">Margen sobre precio público: </dt><dd className="inline font-semibold text-[#172e4c]">{producto.costo !== null && producto.precioPublico !== null && Number(producto.precioPublico) > 0 ? `${new Intl.NumberFormat("es-BO", { maximumFractionDigits: 2 }).format((Number(producto.precioPublico) - Number(producto.costo)) / Number(producto.precioPublico) * 100)} %` : "No disponible"}</dd></div></>}</dl></div>
                  </div>
                  {permisos.includes("productos:gestionar") && <div className="mt-5"><EditarFicha producto={producto} ubicaciones={permisos.includes("inventario:gestionar") ? datos.ubicacionesAjuste : undefined} />{producto.activo && <FormularioPrecios productos={[producto]} />}</div>}
                </div>
              </details>
            ))}
            {datos.productos.length === 0 && <p className="rounded-xl bg-[#f8fbff] p-6 text-center text-sm text-[#526b85]">No encontramos productos. Prueba con otros filtros.</p>}
          </div>
          <nav aria-label="Paginación del catálogo" className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-[#526b85]">
            <span>Mostrando {total ? (datos.pagina - 1) * 12 + 1 : 0}–{Math.min(datos.pagina * 12, total)} de {total}</span>
            <div className="flex items-center gap-2"><button type="button" className="min-h-11 rounded-lg border border-[#d9e5f1] px-3 font-semibold disabled:opacity-40" disabled={pagina <= 1} onClick={() => setPagina(pagina - 1)}>Anterior</button><span>{pagina} / {paginas}</span><button type="button" className="min-h-11 rounded-lg border border-[#d9e5f1] px-3 font-semibold disabled:opacity-40" disabled={pagina >= paginas} onClick={() => setPagina(pagina + 1)}>Siguiente</button></div>
          </nav>
        </>
      )}
      <p className="mt-4 text-xs leading-5 text-[#526b85]">Los productos pueden compartir código. Revisa sus características para diferenciarlos. La clasificación importada es provisional.</p>
    </section>
  );
}
