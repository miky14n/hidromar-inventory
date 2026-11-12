"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export function useDatos<T>(url: string) {
  const router = useRouter();
  const [datos, setDatos] = useState<T | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    let activo = true;
    let controlador: AbortController | undefined;
    async function cargar() {
      controlador?.abort(); controlador = new AbortController();
      try {
        const respuesta = await fetch(url, { credentials: "same-origin", cache: "no-store", signal: controlador.signal });
        if (respuesta.redirected || respuesta.status === 401) { router.replace("/iniciar-sesion"); return; }
        if (respuesta.status === 403) { router.replace("/sin-acceso"); return; }
        if (!respuesta.ok) throw new Error("No se pudo cargar la información. Inténtalo de nuevo.");
        const valor = await respuesta.json() as T;
        if (activo) { setDatos(valor); setError(""); }
      } catch (e) { if (activo && !(e instanceof DOMException && e.name === "AbortError")) setError("No se pudo cargar la información. Recarga la página para intentar de nuevo."); }
    }
    void cargar(); window.addEventListener("hidromar:actualizar", cargar);
    return () => { activo = false; controlador?.abort(); window.removeEventListener("hidromar:actualizar", cargar); };
  }, [url, router]);
  return { datos, error };
}
