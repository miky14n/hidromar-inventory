"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth/client";

export default function InicioSesion() {
  const [mostrar, setMostrar] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);
  const [modoCodigo, setModoCodigo] = useState(false);
  const [correoCodigo, setCorreoCodigo] = useState("");
  const [codigoEnviado, setCodigoEnviado] = useState(false);
  const router = useRouter();
  async function iniciarSesion(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const datos = new FormData(event.currentTarget);
    setCargando(true);
    setMensaje("");
    try {
      const { error } = await authClient.signIn.email({ email: String(datos.get("email") ?? "").trim(), password: String(datos.get("password") ?? "") });
      if (error) { setMensaje("No se pudo iniciar sesión. Revisa tu correo y contraseña."); return; }
      router.replace("/");
      router.refresh();
    } catch {
      setMensaje("No fue posible conectar con el servicio de acceso. Inténtalo de nuevo.");
    } finally { setCargando(false); }
  }
  async function entrarConCodigo(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const datos = new FormData(event.currentTarget);
    setCargando(true);
    setMensaje("");
    try {
      if (!codigoEnviado) {
        const correo = String(datos.get("email") ?? "").trim();
        const { error } = await authClient.emailOtp.requestPasswordReset({ email: correo });
        if (error) { setMensaje("No se pudo enviar el código. Inténtalo de nuevo."); return; }
        setCorreoCodigo(correo);
        setCodigoEnviado(true);
      } else {
        const { error } = await authClient.emailOtp.resetPassword({ email: correoCodigo, otp: String(datos.get("otp") ?? "").trim(), password: String(datos.get("newPassword") ?? "") });
        if (error) { setMensaje("No se pudo establecer la contraseña. Comprueba el código y vuelve a intentarlo."); return; }
        setModoCodigo(false);
        setCodigoEnviado(false);
        setCorreoCodigo("");
        setMensaje("Contraseña establecida. Ya puedes iniciar sesión.");
      }
    } catch { setMensaje("No fue posible conectar con el servicio de acceso. Inténtalo de nuevo."); }
    finally { setCargando(false); }
  }
  return <section className="flex flex-col items-center justify-center bg-hidro-fondo px-[8%] py-11 max-[760px]:flex-1 max-[760px]:px-6 max-[760px]:pb-[50px] max-[760px]:pt-[30px] max-[420px]:px-[18px] max-[420px]:pb-10 max-[420px]:pt-[26px]"><div className="w-full max-w-[460px] rounded-3xl border border-[#dce6f0] bg-white p-7 shadow-[0_18px_50px_#082a5a12] max-[420px]:p-5"><Link href="/" className="mb-8 inline-block text-xs font-bold text-[#526b85] no-underline hover:text-[#0759bd] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#e51a3a] max-[760px]:mb-[30px]">← Volver al inicio</Link><div className="[&_h2]:my-0! [&_h2]:mb-2! [&_h2]:mt-3.5! [&_h2]:text-[34px]! [&_h2]:font-bold [&_h2]:tracking-[-.04em]! [&_h2]:text-[#102d54] [&_h2_span]:text-[#e51a3a] [&_p]:text-[13px]! max-[760px]:[&_h2]:text-[29px]!"><span className="text-[10px] font-bold tracking-[.14em] text-[#0759bd]">BIENVENIDO A HIDROMAR</span><h2>Iniciar sesión<span>.</span></h2><p>Ingresa tus datos para acceder al panel de gestión.</p></div>
      {modoCodigo ? <form className="mt-[26px]" onSubmit={entrarConCodigo}>{codigoEnviado ? <><p className="mb-[18px]! text-xs! leading-normal text-[#667f9c]!">Si el correo está habilitado, recibirás un código para establecer tu contraseña.</p><label className="mb-[19px] flex flex-col gap-2 text-sm font-semibold text-hidro-texto [&_input]:h-13 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-[#d9e5f0] [&_input]:bg-white [&_input]:px-3.5 [&_input]:font-normal [&_input]:text-base [&_input]:text-hidro-texto [&_input]:outline-none [&_input::placeholder]:text-[#9cabbc] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b]"><span>Código recibido por correo</span><input name="otp" inputMode="numeric" autoComplete="one-time-code" placeholder="Código de verificación" required /></label><label className="mb-[19px] flex flex-col gap-2 text-sm font-semibold text-hidro-texto [&_input]:h-13 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-[#d9e5f0] [&_input]:bg-white [&_input]:px-3.5 [&_input]:font-normal [&_input]:text-base [&_input]:text-hidro-texto [&_input]:outline-none [&_input::placeholder]:text-[#9cabbc] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b]"><span>Nueva contraseña</span><input type="password" name="newPassword" autoComplete="new-password" minLength={8} required /></label></> : <label className="mb-[19px] flex flex-col gap-2 text-sm font-semibold text-hidro-texto [&_input]:h-13 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-[#d9e5f0] [&_input]:bg-white [&_input]:px-3.5 [&_input]:font-normal [&_input]:text-base [&_input]:text-hidro-texto [&_input]:outline-none [&_input::placeholder]:text-[#9cabbc] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b]"><span>Correo electrónico</span><input type="email" name="email" autoComplete="username" placeholder="nombre@ejemplo.com" required /></label>}<button type="submit" className="min-h-13 w-full rounded-xl border-0 bg-hidro-rojo text-sm font-bold text-white shadow-[0_8px_18px_#0759bd25] hover:bg-hidro-rojo-oscuro focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#e51a3a] disabled:cursor-wait disabled:opacity-65 [&_span]:ml-3" disabled={cargando}>{cargando ? "Procesando…" : codigoEnviado ? "Establecer contraseña" : "Enviar código"} <span aria-hidden="true">→</span></button></form> : <form className="mt-[26px]" onSubmit={iniciarSesion}><label className="mb-[19px] flex flex-col gap-2 text-sm font-semibold text-hidro-texto [&_input]:h-13 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-[#d9e5f0] [&_input]:bg-white [&_input]:px-3.5 [&_input]:font-normal [&_input]:text-base [&_input]:text-hidro-texto [&_input]:outline-none [&_input::placeholder]:text-[#9cabbc] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b]"><span>Correo electrónico</span><input type="email" name="email" autoComplete="username" placeholder="nombre@ejemplo.com" required /></label><label className="mb-[19px] flex flex-col gap-2 text-sm font-semibold text-hidro-texto [&_input]:h-13 [&_input]:w-full [&_input]:rounded-xl [&_input]:border [&_input]:border-[#d9e5f0] [&_input]:bg-white [&_input]:px-3.5 [&_input]:font-normal [&_input]:text-base [&_input]:text-hidro-texto [&_input]:outline-none [&_input::placeholder]:text-[#9cabbc] [&_input:focus]:border-[#0759bd] [&_input:focus]:shadow-[0_0_0_3px_#0759bd1b]"><span>Contraseña</span><span className="relative block [&_input]:pr-[75px] [&_button]:absolute [&_button]:right-3 [&_button]:top-1/2 [&_button]:-translate-y-1/2 [&_button]:border-0 [&_button]:bg-transparent [&_button]:text-[11px] [&_button]:font-bold [&_button]:text-[#316ba9] [&_button:focus-visible]:outline-3 [&_button:focus-visible]:outline-offset-[3px] [&_button:focus-visible]:outline-[#e51a3a]"><input type={mostrar ? "text" : "password"} name="password" autoComplete="current-password" placeholder="Ingresa tu contraseña" required /><button type="button" onClick={() => setMostrar(!mostrar)} aria-label={mostrar ? "Ocultar contraseña" : "Mostrar contraseña"} aria-pressed={mostrar}>{mostrar ? "Ocultar" : "Mostrar"}</button></span></label><button type="submit" className="min-h-13 w-full rounded-xl border-0 bg-hidro-rojo text-sm font-bold text-white shadow-[0_8px_18px_#0759bd25] hover:bg-hidro-rojo-oscuro focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#e51a3a] disabled:cursor-wait disabled:opacity-65 [&_span]:ml-3" disabled={cargando}>{cargando ? "Ingresando…" : "Iniciar sesión"} <span aria-hidden="true">→</span></button></form>}
      {mensaje && <p className="mt-3.5! text-xs! text-[#275f98]!" role="status">{mensaje}</p>}<button className="mx-auto mt-[18px] block border-0 bg-transparent p-[5px] text-xs font-bold text-[#0759bd] focus-visible:outline-3 focus-visible:outline-offset-[3px] focus-visible:outline-[#e51a3a]" type="button" onClick={() => { setModoCodigo(!modoCodigo); setCodigoEnviado(false); setCorreoCodigo(""); setMensaje(""); }} disabled={cargando}>{modoCodigo ? "Volver a iniciar sesión" : "Establecer o recuperar contraseña"}</button>
      <div className="mt-7 border-t border-[#e5edf5] pt-[22px] text-[11px] leading-[1.8] text-[#526b85] [&_strong]:font-semibold [&_strong]:text-[#59748e]">¿Necesitas ayuda para ingresar?<br /><strong>Contacta al administrador del sistema.</strong></div></div><div className="absolute bottom-[25px] text-[10px] tracking-[.06em] text-[#a3b2c2] [&_span]:mx-[5px] max-[760px]:static max-[760px]:mt-[45px] max-[760px]:self-start">HIDROMAR <span>·</span> Panel de gestión</div></section>;
}
