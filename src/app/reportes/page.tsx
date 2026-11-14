"use client";
import { useState, type FormEvent } from "react";
import Navegacion from "@/components/Navegacion";
import GraficoBarras from "@/components/GraficoBarras";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosReportes } from "@/lib/tipos/reportes";

const dinero = (valor: string) => Number(valor).toLocaleString("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fecha = (valor: string) => new Date(valor).toLocaleString("es-BO", { timeZone: "America/La_Paz", dateStyle: "medium", timeStyle: "short" });

export default function ReportesPage() {
  const [filtros, setFiltros] = useState("");
  const [errorFiltro, setErrorFiltro] = useState("");
  const [rangoPersonalizado, setRangoPersonalizado] = useState(false);
  const [paginaVentas, setPaginaVentas] = useState(1);
  const [paginaInventario, setPaginaInventario] = useState(1);
  const parametros = new URLSearchParams(filtros);
  parametros.set("ventas", String(paginaVentas));
  parametros.set("inventario", String(paginaInventario));
  const { datos, error } = useDatos<DatosReportes>(`/api/reportes?${parametros}`);

  function aplicar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = new FormData(evento.currentTarget);
    const desde = String(formulario.get("desde") || "");
    const hasta = String(formulario.get("hasta") || "");
    if (rangoPersonalizado && (!desde || !hasta)) {
      setErrorFiltro("Selecciona las dos fechas del rango personalizado.");
      return;
    }
    if (desde && hasta && desde > hasta) {
      setErrorFiltro("La fecha inicial debe ser anterior o igual a la fecha final.");
      return;
    }
    setErrorFiltro("");
    const p = new URLSearchParams();
    for (const nombre of ["ubicacion", "vendedor", ...(rangoPersonalizado ? ["desde", "hasta"] : ["periodo"])]) {
      const valor = String(formulario.get(nombre) || "").trim();
      if (valor) p.set(nombre, valor);
    }
    setPaginaVentas(1);
    setPaginaInventario(1);
    setFiltros(p.toString());
  }

  if (error) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" role="alert">{error}</main>;
  if (!datos) return <main className="m-auto max-w-[1100px] px-[6%] pb-8 pt-[42px] max-[760px]:px-5 max-[760px]:py-[30px] max-[420px]:px-3.5 max-[420px]:py-6" aria-live="polite">Cargando reportes…</main>;
  const { reportes: r, permisos } = datos;

  return (
    <div className="flex min-h-screen max-[760px]:flex-col">
      <Navegacion actual="reportes" permisos={permisos} />
      <main className="min-w-0 flex-1 bg-hidro-fondo">
        <header className="flex min-h-16 items-center justify-between border-b border-[#dce6f0] bg-white px-[6%] text-sm text-[#526b85] [&_strong]:font-bold [&_strong]:text-[#0759bd] max-[760px]:min-h-14 max-[760px]:px-5">
          <span>
            Hidromar <span className="px-2.5 text-[#c3d0d5]">/</span> <strong>Reportes</strong>
          </span>
          <span className="text-[11px] font-bold tracking-[.1em] text-[#586f89] max-[760px]:hidden">ANÁLISIS DEL NEGOCIO</span>
        </header>
        <div className="m-auto max-w-[1220px] px-[6%] pb-8 pt-[38px] max-[760px]:px-5 max-[760px]:py-[26px] max-[420px]:px-3.5 max-[420px]:py-6">
          <div className="mb-[25px] flex items-center justify-between gap-5 max-[600px]:flex-col max-[600px]:items-start [&_h1]:my-[9px]! [&_h1]:text-[32px]! [&_h1]:font-bold max-[600px]:[&_h1]:text-[27px]! [&_p]:my-1.5! [&_p]:text-[13px]! [&_p]:leading-normal! [&_p]:text-[#526b85]!">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-[.15em] text-hidro-rojo [&>span]:h-[7px] [&>span]:w-[7px] [&>span]:rounded-full [&>span]:bg-[#e51937]">
                <span /> INFORMACIÓN PARA DECIDIR
              </div>
              <h1>Reportes</h1>
              <p>Consulta las ventas y el estado actual de tus existencias.</p>
            </div>
            <span className="whitespace-nowrap rounded-[30px] bg-[#e6f2ff] px-3.5 py-[9px] text-[11px] font-bold text-[#0b5cb4]">
              ◈ Acceso administrativo
            </span>
          </div>

          <form className="mb-5 rounded-[22px] border border-[#dce6f0] bg-white p-7 shadow-[0_8px_28px_#123b680a] max-[600px]:p-5" onSubmit={aplicar}>
            <div className="mb-6 border-b border-[#e4edf5] pb-5 [&_p]:mt-2 [&_p]:text-sm [&_p]:leading-6 [&_p]:text-[#526b85] [&_strong]:block [&_strong]:text-xl [&_strong]:font-bold [&_strong]:text-hidro-texto">
              <div>
                <strong>Personaliza tu consulta</strong>
                <p>Las fechas y el vendedor se aplican a las ventas. La ubicación se aplica a ambos reportes.</p>
              </div>
            </div>
            {errorFiltro && <p role="alert" className="mt-3 text-xs text-[#b4233c]">{errorFiltro}</p>}
            <div className="grid grid-cols-[1fr_1fr_1.5fr_auto] items-end gap-4 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1 [&_input]:min-h-12 [&_input]:min-w-0 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-[#b9cadb] [&_input]:bg-white [&_input]:px-3 [&_input]:text-base [&_input]:text-[#173c67] [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-offset-2 [&_input:focus-visible]:outline-hidro-azul [&_label]:grid [&_label]:gap-2 [&_label]:text-sm [&_label]:font-bold [&_label]:text-[#536c86] [&_select:disabled]:bg-[#f8fafc] [&_select:disabled]:text-[#9ba8b8] [&_select]:min-h-12 [&_select]:min-w-0 [&_select]:w-full [&_select]:rounded-xl [&_select]:border [&_select]:border-[#b9cadb] [&_select]:bg-white [&_select]:px-3 [&_select]:text-base [&_select]:text-[#173c67] [&_select:focus-visible]:outline-2 [&_select:focus-visible]:outline-offset-2 [&_select:focus-visible]:outline-hidro-azul">
              <label>
                Período
                <select name="periodo" disabled={rangoPersonalizado} defaultValue="todos">
                  <option value="todos">Todo el historial</option>
                  <option value="dia">Hoy</option>
                  <option value="semana">Esta semana</option>
                  <option value="mes">Este mes</option>
                  <option value="trimestre">Este trimestre</option>
                  <option value="semestre">Este semestre</option>
                  <option value="anio">Este año</option>
                </select>
              </label>
              <label>
                Ubicación
                <select name="ubicacion">
                  <option value="">Todas las ubicaciones</option>
                  {r.ubicaciones.map((u) => (
                    <option key={u.id} value={u.id}>{u.nombre}</option>
                  ))}
                </select>
              </label>
              <label>
                Nombre del vendedor
                <input name="vendedor" type="search" maxLength={100} placeholder="Buscar por nombre" />
              </label>
              <button
                className="min-h-12 rounded-xl border-0 bg-hidro-rojo px-5 py-3 text-sm font-bold text-white hover:bg-hidro-rojo-oscuro focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-hidro-azul"
                type="submit"
              >
                Aplicar filtros
              </button>
            </div>
            <label className="mt-[17px] flex min-h-11 items-center gap-3 text-sm font-bold text-[#536c86] [&_input]:h-4 [&_input]:w-4 [&_input]:accent-hidro-rojo">
              <input
                type="checkbox"
                checked={rangoPersonalizado}
                onChange={(e) => {
                  setRangoPersonalizado(e.target.checked);
                  setErrorFiltro("");
                }}
              />
              Usar un rango de fechas personalizado
            </label>
            {rangoPersonalizado && (
              <div className="mt-3.5 grid grid-cols-2 gap-3 max-[700px]:grid-cols-1 [&_input]:min-h-12 [&_input]:min-w-0 [&_input]:rounded-lg [&_input]:border [&_input]:border-[#b9cadb] [&_input]:px-2.5 [&_input]:text-[#173c67] [&_label]:grid [&_label]:gap-1.5 [&_label]:text-sm [&_label]:font-bold [&_label]:text-[#536c86]">
                <label>
                  Desde
                  <input type="date" name="desde" required />
                </label>
                <label>
                  Hasta
                  <input type="date" name="hasta" required />
                </label>
              </div>
            )}
          </form>

          <div className="mb-5 grid grid-cols-3 gap-1 overflow-hidden rounded-[22px] bg-[#c7daec] max-[760px]:grid-cols-1 [&>div]:bg-hidro-marino [&>div]:p-6 [&_small]:mt-2 [&_small]:block [&_small]:text-xs [&_small]:leading-5 [&_small]:text-[#c4d7ed] [&_span]:block [&_span]:text-[11px] [&_span]:font-bold [&_span]:tracking-[.09em] [&_span]:text-hidro-amarillo [&_strong]:mt-3 [&_strong]:block [&_strong]:text-3xl [&_strong]:font-bold [&_strong]:leading-none [&_strong]:text-white">
            <div>
              <span>VENTAS CONFIRMADAS</span>
              <strong>{r.resumen.cantidad}</strong>
              <small>En el período y filtros seleccionados</small>
            </div>
            <div>
              <span>IMPORTE VENDIDO</span>
              <strong>Bs {dinero(r.resumen.total)}</strong>
              <small>Total de ventas confirmadas</small>
            </div>
            <div>
              <span>EXISTENCIAS</span>
              <strong>{r.inventario[0]?.filas ?? (paginaInventario === 1 ? 0 : "—")}</strong>
              <small>Productos por ubicación con movimientos</small>
            </div>
          </div>

          <div className="mb-5 grid grid-cols-2 gap-[18px] max-[700px]:grid-cols-1">
            <GraficoBarras titulo="Ventas por ubicación" descripcion="Importe vendido en las 10 ubicaciones con mayores ventas." datos={r.porUbicacion} />
            <GraficoBarras titulo="Cobros por medio de pago" descripcion="Pagos confirmados de las ventas seleccionadas." datos={r.porPago} />
          </div>

          <section className="mb-5 rounded-[22px] border border-[#dce6f0] bg-white p-7 shadow-[0_8px_28px_#123b680a] max-[600px]:p-5">
            <div className="mb-5 flex items-start justify-between gap-[15px] max-[600px]:flex-col [&_h2]:my-1.5! [&_h2]:text-[19px]! [&_h2]:font-bold [&_p]:my-1.5! [&_p]:text-[13px]! [&_p]:leading-normal! [&_p]:text-[#526b85]!">
              <div>
                <span className="text-[11px] font-extrabold tracking-[.09em] text-hidro-rojo">COMERCIAL</span>
                <h2>Detalle de ventas</h2>
                <p>Operaciones confirmadas, ordenadas de la más reciente a la más antigua.</p>
              </div>
              <span className="whitespace-nowrap rounded-[30px] bg-[#e6f2ff] px-3.5 py-[9px] text-[11px] font-bold text-[#0b5cb4] max-[600px]:text-[9px]">
                Bs · BOLIVIANOS
              </span>
            </div>
            <div className="border-t border-[#eaf0f6]">
              {r.ventas.length === 0 ? (
                <p className="py-5 text-center text-[13px] text-[#526b85]">No hay ventas para esta selección.</p>
              ) : (
                r.ventas.map((v) => (
                  <article className="flex items-center justify-between gap-3 border-b border-[#edf2f7] py-3.5 max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-2.5" key={v.id}>
                    <div className="flex items-center gap-3 [&_small]:mt-1 [&_small]:block [&_small]:text-xs [&_small]:text-[#526b85] [&_strong]:block [&_strong]:text-[13px] [&_strong]:font-semibold [&_strong]:text-[#24496f]">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#eaf3ff] text-base font-bold text-[#0759bd]">↗</span>
                      <div>
                        <strong>Venta #{v.id}</strong>
                        <small>{fecha(v.fecha)} · {v.ubicacion}</small>
                      </div>
                    </div>
                    <div className="flex items-center gap-5 text-right text-xs text-[#627b95] max-[600px]:w-full max-[600px]:flex-wrap max-[600px]:justify-between max-[600px]:pl-12 max-[600px]:text-left [&_strong]:text-sm [&_strong]:font-bold [&_strong]:text-[#1a3f68]">
                      <span>{v.vendedor}</span>
                      <span>{v.metodos}</span>
                      <strong>Bs {dinero(v.total)}</strong>
                    </div>
                  </article>
                ))
              )}
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[#edf2f7] pt-4 text-xs text-[#627b95] [&_button:disabled]:cursor-not-allowed [&_button:disabled]:opacity-40 [&_button]:rounded-md [&_button]:border [&_button]:border-[#d9e5f1] [&_button]:bg-white [&_button]:px-3 [&_button]:min-h-11 [&_button]:py-2 [&_button]:font-bold [&_button]:text-[#245888]">
              <button type="button" disabled={paginaVentas === 1} onClick={() => setPaginaVentas((n) => n - 1)}>
                ← Anterior
              </button>
              <span>Página {paginaVentas}</span>
              <button type="button" disabled={paginaVentas * 50 >= r.resumen.cantidad} onClick={() => setPaginaVentas((n) => n + 1)}>
                Siguiente →
              </button>
            </div>
          </section>

          <section className="mb-5 rounded-[22px] border border-[#dce6f0] bg-white p-7 shadow-[0_8px_28px_#123b680a] max-[600px]:p-5">
            <div className="mb-5 flex items-start justify-between gap-[15px] max-[600px]:flex-col [&_h2]:my-1.5! [&_h2]:text-[19px]! [&_h2]:font-bold [&_p]:my-1.5! [&_p]:text-[13px]! [&_p]:leading-normal! [&_p]:text-[#526b85]!">
              <div>
                <span className="text-[11px] font-extrabold tracking-[.09em] text-hidro-rojo">INVENTARIO</span>
                <h2>Existencias por ubicación</h2>
                <p>Saldo actual, incluyendo salidas de traspasos pendientes de recepción.</p>
              </div>
              <span className="whitespace-nowrap rounded-[30px] bg-[#e6f2ff] px-3.5 py-[9px] text-[11px] font-bold text-[#0b5cb4] max-[600px]:text-[9px]">
                SALDO ACTUAL
              </span>
            </div>
            <div className="border-t border-[#eaf0f6]">
              {r.inventario.length === 0 ? (
                <p className="py-5 text-center text-[13px] text-[#526b85]">No hay movimientos de inventario para esta selección.</p>
              ) : (
                r.inventario.map((i) => (
                  <article className="flex items-center justify-between gap-3 border-b border-[#edf2f7] py-3.5 max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-2.5" key={`${i.id}-${i.ubicacionId}`}>
                    <div className="flex items-center gap-3 [&_small]:mt-1 [&_small]:block [&_small]:text-xs [&_small]:text-[#526b85] [&_strong]:block [&_strong]:text-[13px] [&_strong]:font-semibold [&_strong]:text-[#24496f]">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#edf6ee] text-base font-bold text-[#1c7847]">▦</span>
                      <div>
                        <strong>{i.producto}</strong>
                        <small>{i.codigo ? `Código ${i.codigo} · ` : ""}{i.ubicacion}</small>
                      </div>
                    </div>
                    <div className="flex items-center gap-5 text-right text-xs text-[#627b95] max-[600px]:w-full max-[600px]:flex-wrap max-[600px]:justify-between max-[600px]:pl-12 max-[600px]:text-left [&_strong]:text-sm [&_strong]:font-bold [&_strong]:text-[#1a3f68]">
                      <strong>{Number(i.cantidad).toLocaleString("es-BO", { maximumFractionDigits: 4 })} {i.unidad}</strong>
                    </div>
                  </article>
                ))
              )}
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[#edf2f7] pt-4 text-xs text-[#627b95] [&_button:disabled]:cursor-not-allowed [&_button:disabled]:opacity-40 [&_button]:rounded-md [&_button]:border [&_button]:border-[#d9e5f1] [&_button]:bg-white [&_button]:px-3 [&_button]:min-h-11 [&_button]:py-2 [&_button]:font-bold [&_button]:text-[#245888]">
              <button type="button" disabled={paginaInventario === 1} onClick={() => setPaginaInventario((n) => n - 1)}>
                ← Anterior
              </button>
              <span>Página {paginaInventario}</span>
              <button type="button" disabled={paginaInventario * 50 >= (r.inventario[0]?.filas ?? 0)} onClick={() => setPaginaInventario((n) => n + 1)}>
                Siguiente →
              </button>
            </div>
          </section>
          <footer className="mt-6 text-[10px] tracking-[.05em] text-[#a2b1b7] [&_span]:mx-1.5">HIDROMAR <span>·</span> Gestión de inventario</footer>
        </div>
      </main>
    </div>
  );
}
