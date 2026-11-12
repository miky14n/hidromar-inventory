"use client";
export type Resultado = { ok: boolean; mensaje: string };
export async function enviar(url: string, metodo: string, datos: FormData | Record<string, unknown>): Promise<Resultado> {
  try {
    const formulario = datos instanceof FormData;
    const respuesta = await fetch(url, { method: metodo, credentials: "same-origin", headers: formulario ? undefined : { "Content-Type": "application/json" }, body: formulario ? datos : JSON.stringify(datos), cache: "no-store" });
    if (respuesta.redirected || respuesta.status === 401) return { ok: false, mensaje: "Tu sesión terminó. Inicia sesión de nuevo." };
    const cuerpo = await respuesta.json();
    if (!respuesta.ok) return { ok: false, mensaje: cuerpo.mensaje ?? "No se pudo procesar la solicitud." };
    if (cuerpo.ok) window.dispatchEvent(new Event("hidromar:actualizar"));
    return cuerpo;
  } catch { return { ok: false, mensaje: "No se pudo conectar con el servidor. Inténtalo de nuevo." }; }
}
