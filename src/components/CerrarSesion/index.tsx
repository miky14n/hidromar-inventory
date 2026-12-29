"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/client";

export default function CerrarSesion({ fondoClaro = false }: { fondoClaro?: boolean }) {
  const [error, setError] = useState(false);
  const [cargando, setCargando] = useState(false);
  const router = useRouter();
  async function cerrar() {
    setCargando(true);
    setError(false);
    try {
      const resultado = await authClient.signOut();
      if (resultado.error) { setError(true); return; }
      router.replace("/iniciar-sesion");
      router.refresh();
    } catch { setError(true); } finally { setCargando(false); }
  }
  return <div><button type="button" className={`flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60 ${fondoClaro ? "text-hidro-azul hover:bg-[#eaf2ff] focus-visible:outline-hidro-azul" : "text-[#c5d8ee] hover:bg-white/10 hover:text-white focus-visible:outline-hidro-amarillo"}`} onClick={cerrar} disabled={cargando}><svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 17v2H5V5h5v2M14 8l4 4-4 4M8 12h10" /></svg>{cargando ? "Cerrando…" : "Cerrar sesión"}</button>{error && <span role="alert" className={`block px-3 text-xs ${fondoClaro ? "text-[#a32c3f]" : "text-[#ffd6d9]"}`}>No se pudo cerrar sesión.</span>}</div>;
}
