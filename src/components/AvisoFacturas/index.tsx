"use client";
import { useEffect, useRef, useState } from "react";
import type { Factura } from "@/lib/tipos/facturas";

async function obtenerFacturas(signal?: AbortSignal) {
  const respuesta = await fetch("/api/facturas/avisos", {
    cache: "no-store",
    signal,
  });
  if (!respuesta.ok)
    throw new Error("No se pudieron consultar los facturas pendientes.");
  return ((await respuesta.json()) as { facturas: Factura[] }).facturas;
}

export default function AvisoFacturas() {
  const [facturas, setFacturas] = useState<Factura[]>([]);
  const [error, setError] = useState("");
  const [pendiente, setPendiente] = useState<string | null>(null);
  const [minimizado, setMinimizado] = useState(false);
  const [posicion, setPosicion] = useState<{ x: number; y: number } | null>(
    null,
  );
  const ventana = useRef<HTMLElement>(null);
  const arrastre = useRef<{ id: number; dx: number; dy: number } | null>(null);
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (window.matchMedia("(max-width: 760px)").matches) setMinimizado(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    let controlador: AbortController;
    function actualizar() {
      controlador?.abort();
      controlador = new AbortController();
      obtenerFacturas(controlador.signal)
        .then((datos) => {
          setFacturas(datos);
          setError("");
        })
        .catch((e) => {
          if (e.name !== "AbortError")
            setError("No se pudieron consultar los facturas pendientes.");
        });
    }
    actualizar();
    window.addEventListener("hidromar:actualizar", actualizar);
    return () => {
      controlador.abort();
      window.removeEventListener("hidromar:actualizar", actualizar);
    };
  }, []);
  function limitarPosicion(x: number, y: number) {
    const rect = ventana.current?.getBoundingClientRect();
    if (!rect) return { x, y };
    return {
      x: Math.max(0, Math.min(x, window.innerWidth - rect.width)),
      y: Math.max(0, Math.min(y, window.innerHeight - rect.height)),
    };
  }
  useEffect(() => {
    function ajustar() {
      setPosicion((actual) =>
        actual ? limitarPosicion(actual.x, actual.y) : null,
      );
    }
    window.addEventListener("resize", ajustar);
    return () => window.removeEventListener("resize", ajustar);
  }, []);
  async function atender(id: string) {
    setPendiente(id);
    setError("");
    try {
      const fechaAtencion = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/La_Paz",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date());
      const respuesta = await fetch(`/api/facturas/avisos/${id}`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fechaAtencion }),
      });
      const resultado = (await respuesta.json()) as { mensaje?: string };
      if (!respuesta.ok) {
        setError(resultado.mensaje || "No se pudo actualizar el aviso.");
        return;
      }
      setFacturas((actuales) =>
        actuales.filter((factura) => factura.id !== id),
      );
      window.dispatchEvent(new Event("hidromar:actualizar"));
      try {
        setFacturas(await obtenerFacturas());
      } catch {
        setError(
          "El aviso se atendió, pero no se pudo actualizar el resto de la lista.",
        );
      }
    } catch {
      setError("No se pudo actualizar el aviso. Inténtalo nuevamente.");
    } finally {
      setPendiente(null);
    }
  }
  if (!facturas.length && !error) return null;
  return (
    <section
      ref={ventana}
      role="region"
      aria-label="Facturas pendientes"
      className="fixed bottom-4 right-4 z-50 flex w-[min(357px,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] flex-col overflow-hidden rounded-2xl border border-[#c7d8e9] bg-white text-[#102c50] shadow-[0_16px_55px_#082a5a40]"
      style={
        posicion
          ? { left: posicion.x, top: posicion.y, right: "auto", bottom: "auto" }
          : undefined
      }
    >
      <div
        className="flex shrink-0 touch-none cursor-grab select-none items-center gap-2 bg-[#082a5a] p-3 text-white active:cursor-grabbing"
        onPointerDown={(event) => {
          if (
            event.button !== 0 ||
            (event.target as HTMLElement).closest("[data-control-ventana]")
          )
            return;
          const rect = ventana.current?.getBoundingClientRect();
          if (!rect) return;
          arrastre.current = {
            id: event.pointerId,
            dx: event.clientX - rect.left,
            dy: event.clientY - rect.top,
          };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (arrastre.current?.id !== event.pointerId) return;
          setPosicion(
            limitarPosicion(
              event.clientX - arrastre.current.dx,
              event.clientY - arrastre.current.dy,
            ),
          );
        }}
        onPointerUp={() => {
          arrastre.current = null;
        }}
        onPointerCancel={() => {
          arrastre.current = null;
        }}
        onLostPointerCapture={() => {
          arrastre.current = null;
        }}
      >
        <button
          type="button"
          aria-label="Mover ventana de recordatorios con las flechas del teclado."
          className="grid h-11 w-11 shrink-0 cursor-grab place-items-center rounded-lg text-[#c8d9eb] hover:bg-white/10 active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4d53b]"
          onKeyDown={(event) => {
            const movimientos: Record<string, [number, number]> = {
              ArrowLeft: [-20, 0],
              ArrowRight: [20, 0],
              ArrowUp: [0, -20],
              ArrowDown: [0, 20],
            };
            const movimiento = movimientos[event.key];
            const rect = ventana.current?.getBoundingClientRect();
            if (!movimiento || !rect) return;
            event.preventDefault();
            setPosicion(
              limitarPosicion(
                rect.left + movimiento[0],
                rect.top + movimiento[1],
              ),
            );
          }}
        >
          <span aria-hidden="true" className="text-xl">
            ⠿
          </span>
        </button>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-bold">Facturas pendientes</h2>
          <p className="mt-0.5 text-xs text-[#c8d9eb]">
            {facturas.length}{" "}
            {facturas.length === 1
              ? "factura pendiente"
              : "facturas pendientes"}
          </p>
        </div>
        <button
          type="button"
          data-control-ventana
          onClick={() => {
            setMinimizado((valor) => !valor);
            if (posicion) setPosicion(null);
          }}
          aria-expanded={!minimizado}
          aria-controls="contenido-avisos-facturas"
          aria-label={
            minimizado
              ? "Abrir facturas pendientes"
              : "Minimizar facturas pendientes"
          }
          className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-lg text-xl hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4d53b]"
        >
          <span aria-hidden="true">{minimizado ? "▢" : "−"}</span>
        </button>
      </div>
      <div
        id="contenido-avisos-facturas"
        hidden={minimizado}
        className="min-h-0 overflow-y-auto overscroll-contain p-4"
      >
        <p className="text-sm leading-6 text-[#405c78]">
          Estas facturas son de meses anteriores. Cuando completes el
          seguimiento de una, márcala para quitar su recordatorio.
        </p>
        {error && (
          <p
            role="alert"
            className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-800"
          >
            {error}
          </p>
        )}
        <ul className="mt-4 grid gap-3">
          {facturas.map((f) => (
            <li
              key={f.id}
              className="rounded-xl border border-[#dce6f0] bg-[#f7faff] p-3"
            >
              <div className="min-w-0 break-words text-sm leading-6">
                <strong className="block text-[#102c50]">
                  Factura {f.numero}
                </strong>
                <span className="block text-[#405c78]">{f.producto}</span>
                <span className="text-xs text-[#526b85]">
                  Fecha de factura: {f.fecha}
                </span>
              </div>
              <button
                type="button"
                disabled={pendiente !== null}
                onClick={() => void atender(f.id)}
                aria-label={`Marcar seguimiento de factura ${f.numero} como completado`}
                className="mt-3 min-h-11 w-full rounded-lg bg-hidro-azul px-3 py-2 text-sm font-bold text-white hover:bg-[#064492] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0759bd] disabled:cursor-wait disabled:opacity-60"
              >
                {pendiente === f.id
                  ? "Guardando…"
                  : "Registrar emision de factura"}
              </button>
            </li>
          ))}
        </ul>
        {facturas.length === 100 && (
          <p className="mt-3 text-xs text-[#526b85]">
            Se muestran las 100 facturas pendientes más antiguas.
          </p>
        )}
      </div>
    </section>
  );
}
