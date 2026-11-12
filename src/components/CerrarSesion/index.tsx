"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/client";

export default function CerrarSesion() {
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
  return <div className="signout-wrap"><button type="button" className="signout-button" onClick={cerrar} disabled={cargando}>{cargando ? "Cerrando…" : "Cerrar sesión"}</button>{error && <span role="alert">No se pudo cerrar sesión.</span>}</div>;
}
