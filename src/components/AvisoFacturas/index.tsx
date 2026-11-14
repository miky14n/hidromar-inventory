"use client";
import { useEffect, useState } from "react";
import type { Factura } from "@/lib/tipos/facturas";

async function obtenerFacturas(signal?: AbortSignal) {
  const respuesta = await fetch("/api/facturas/avisos", { cache: "no-store", signal });
  if (!respuesta.ok) throw new Error("No se pudieron consultar los recordatorios de facturas.");
  return (await respuesta.json() as { facturas: Factura[] }).facturas;
}

export default function AvisoFacturas() {
  const [facturas, setFacturas] = useState<Factura[]>([]);
  const [error, setError] = useState("");
  const [pendiente, setPendiente] = useState<string | null>(null);
  useEffect(() => {
    const controlador = new AbortController();
    obtenerFacturas(controlador.signal).then(datos => { setFacturas(datos); setError(""); }).catch(e => { if (e.name !== "AbortError") setError("No se pudieron consultar los recordatorios de facturas."); });
    return () => controlador.abort();
  }, []);
  async function atender(id: string) {
    setPendiente(id); setError("");
    try {
      const respuesta = await fetch(`/api/facturas/avisos/${id}`, { method: "POST", credentials: "same-origin" });
      const resultado = await respuesta.json() as { mensaje?: string };
      if (!respuesta.ok) { setError(resultado.mensaje || "No se pudo actualizar el aviso."); return; }
      setFacturas(actuales => actuales.filter(factura => factura.id !== id));
      try { setFacturas(await obtenerFacturas()); } catch { setError("El aviso se atendió, pero no se pudo actualizar el resto de la lista."); }
    } catch { setError("No se pudo actualizar el aviso. Inténtalo nuevamente."); }
    finally { setPendiente(null); }
  }
  if (!facturas.length && !error) return null;
  return <section aria-label="Recordatorios de facturas" className="my-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
    <h2 className="text-sm font-bold">Facturas registradas el mes anterior</h2>
    <p className="mt-1 text-xs">Marca cada aviso cuando hayas registrado el comprobante. Los demás seguirán pendientes.</p>
    {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-xs text-red-800">{error}</p>}
    <ul className="mt-3 grid gap-2">{facturas.map(f => <li key={f.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-white/70 p-3 text-xs"><div className="min-w-0 break-words"><strong>Factura {f.numero}</strong><span> · {f.producto} · fecha {f.fecha}</span></div><button type="button" disabled={pendiente !== null} onClick={() => void atender(f.id)} aria-label={`Marcar factura ${f.numero} como registrada`} className="min-h-10 rounded-lg bg-[#0759bd] px-3 py-2 font-bold text-white hover:bg-[#064492] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#0759bd] disabled:cursor-wait disabled:opacity-60">{pendiente === f.id ? "Guardando…" : "Marcar como registrada"}</button></li>)}</ul>
    {facturas.length === 100 && <p className="mt-2 text-xs">Se muestran los 100 avisos más recientes.</p>}
  </section>;
}
