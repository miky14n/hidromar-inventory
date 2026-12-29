"use client";
import { useState, type FormEvent } from "react";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosFacturas } from "@/lib/tipos/facturas";
export default function FacturasPage() {
  const { datos, error } = useDatos<DatosFacturas>("/api/facturas");
  const [mensaje, setMensaje] = useState("");
  const [guardando, setGuardando] = useState(false);
  const [ok, setOk] = useState(false);
  async function registrar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget,
      d = new FormData(form);
    setGuardando(true);
    setMensaje("");
    setOk(false);
    try {
      const r = await fetch("/api/facturas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          numero: d.get("numero"),
          producto: d.get("producto"),
          fecha: d.get("fecha"),
        }),
      });
      const body = (await r.json()) as { ok?: boolean; mensaje?: string };
      setMensaje(body.mensaje || "No se pudo registrar la factura.");
      if (r.ok && body.ok) {
        setOk(true);
        form.reset();
        window.dispatchEvent(new Event("hidromar:actualizar"));
      }
    } catch {
      setMensaje(
        "No se pudo conectar. Revisa el listado antes de volver a intentar.",
      );
    } finally {
      setGuardando(false);
    }
  }
  if (error)
    return (
      <main className="m-auto p-8" role="alert">
        {error}
      </main>
    );
  if (!datos)
    return (
      <main className="m-auto p-8" aria-live="polite">
        Cargando facturas…
      </main>
    );
  return (
    <div className="flex min-h-screen max-[760px]:flex-col">
      <main className="min-w-0 flex-1 bg-hidro-fondo">
        <header className="flex min-h-16 items-center border-b border-[#dce6f0] bg-white px-[6%] text-sm text-[#526b85] max-[760px]:min-h-14 max-[760px]:px-5">
          Hidromar <span className="px-2.5 text-[#a3b5c7]">/</span>
          <strong className="text-hidro-azul">Facturas</strong>
        </header>
        <div className="mx-auto max-w-[1220px] px-[6%] pb-12 pt-10 max-[760px]:px-5 max-[760px]:pt-7 max-[420px]:px-4">
          <div className="mb-8">
            <p className="text-[11px] font-bold tracking-[.15em] text-hidro-azul">
              CONTROL ADMINISTRATIVO
            </p>
            <h1 className="mt-2 text-[clamp(1.8rem,3vw,2.5rem)] font-black tracking-[-.04em] text-hidro-texto">
              Seguimiento de facturas<span className="text-hidro-azul">.</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#526b85]">
              Guarda el número, producto y fecha de cada factura para recibir un
              recordatorio.
            </p>
          </div>
          <div className={`grid items-start gap-5 ${datos.permisos.includes("facturas:gestionar") ? "lg:grid-cols-[minmax(280px,.8fr)_minmax(0,1.2fr)]" : "max-w-2xl"}`}>
            <section className="overflow-hidden rounded-[22px] border border-[#dce6f0] bg-white shadow-[0_8px_28px_#123b680a]">
              <div className="border-b border-[#dce6f0] bg-[#f7faff] px-6 py-5 max-[600px]:px-5">
                <p className="text-[11px] font-bold tracking-[.12em] text-hidro-azul">
                  NUEVO REGISTRO
                </p>
                <h2 className="mt-2 text-xl font-bold text-hidro-texto">
                  Agregar factura
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#526b85]">
                  Te recordaremos esta factura desde el mes siguiente a su
                  fecha, hasta que completes el seguimiento.
                </p>
              </div>
              <form
                onSubmit={registrar}
                className="grid gap-5 p-6 max-[600px]:p-5 [&_label]:grid [&_label]:gap-2 [&_label]:text-sm [&_label]:font-semibold [&_label]:text-[#294966] [&_input]:min-h-12 [&_input]:w-full [&_input]:min-w-0 [&_input]:rounded-xl [&_input]:border [&_input]:border-[#b9cadb] [&_input]:bg-white [&_input]:px-4 [&_input]:text-base [&_input]:font-normal [&_input]:text-hidro-texto [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-offset-2 [&_input:focus-visible]:outline-hidro-azul"
              >
                <label>
                  Número de factura
                  <input name="numero" maxLength={80} required />
                </label>
                <label>
                  Nombre del producto
                  <input name="producto" maxLength={200} required />
                </label>
                <label>
                  Fecha de la factura
                  <input name="fecha" type="date" required />
                </label>
                {mensaje && (
                  <p
                    role={ok ? "status" : "alert"}
                    className={`rounded-xl p-4 text-sm ${ok ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}
                  >
                    {mensaje}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={guardando}
                  className="flex min-h-12 items-center justify-between gap-4 rounded-xl bg-hidro-azul px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#064492] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hidro-azul disabled:opacity-60"
                >
                  {guardando ? "Guardando…" : "Guardar factura"}{" "}
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            </section>
            {datos.permisos.includes("facturas:gestionar") && <section className="overflow-hidden rounded-[22px] border border-[#dce6f0] bg-white shadow-[0_8px_28px_#123b680a]">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#dce6f0] px-6 py-5 max-[600px]:px-5">
                <div>
                  <p className="text-[11px] font-bold tracking-[.12em] text-hidro-azul">
                    SEGUIMIENTO
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-hidro-texto">
                    Facturas guardadas
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-[#526b85]">
                    Se muestran los 100 registros más recientes.
                  </p>
                </div>
                <span className="rounded-full bg-[#eaf2ff] px-3 py-2 text-xs font-bold text-hidro-azul">
                  {datos.facturas.length} registros
                </span>
              </div>
              <div className="px-6 max-[600px]:px-5">
                {datos.facturas.length === 0 ? (
                  <p className="py-8 text-sm text-[#526b85]">
                    Todavía no hay facturas guardadas.
                  </p>
                ) : (
                  datos.facturas.map((f) => (
                    <article
                      key={f.id}
                      className="flex flex-wrap items-start justify-between gap-4 border-b border-[#e8eef5] py-5 last:border-b-0"
                    >
                      <div className="min-w-0 flex-1">
                        <strong className="block break-words text-base text-hidro-texto">
                          Factura {f.numero}
                        </strong>
                        <span className="mt-1 block break-words text-sm text-[#526b85]">
                          {f.producto}
                        </span>
                      </div>
                      <div className="text-sm leading-6 text-[#526b85]">
                        <span className="block">
                          Fecha de factura: {f.fecha}
                        </span>
                        <span className="block">
                          Fecha de registro: {f.registrada}
                        </span>
                        {f.fechaAtencion && (
                          <span className="block">
                            Seguimiento completado: {f.fechaAtencion}
                          </span>
                        )}
                        <span
                          className={`mt-1 inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${f.atendida ? "bg-green-50 text-green-800" : "bg-[#fff5ca] text-[#715500]"}`}
                        >
                          {f.atendida
                            ? "Completada"
                            : "Pendiente de seguimiento"}
                        </span>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>}
          </div>
        </div>
      </main>
    </div>
  );
}
