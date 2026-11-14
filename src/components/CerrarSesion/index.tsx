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
  return <div className="mt-3 px-2.5 max-[760px]:m-0 max-[760px]:flex max-[760px]:items-center max-[760px]:justify-center max-[760px]:p-0"><button type="button" className={`border-0 bg-transparent py-2 text-left text-[11px] font-bold focus-visible:outline-3 focus-visible:outline-offset-[3px] max-[760px]:px-[5px] max-[760px]:py-2.5 max-[760px]:text-[10px] ${fondoClaro ? "text-[#0759bd] hover:text-[#064492] focus-visible:outline-[#0759bd]" : "text-[#c5d8ee] hover:text-white focus-visible:outline-[#f4d53b]"}`} onClick={cerrar} disabled={cargando}>{cargando ? "Cerrando…" : "Cerrar sesión"}</button>{error && <span role="alert" className={`block text-[10px] ${fondoClaro ? "text-[#a32c3f]" : "text-[#ffd6d9]"}`}>No se pudo cerrar sesión.</span>}</div>;
}
