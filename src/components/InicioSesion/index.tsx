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
  return <section className="login-form-side"><div className="login-card"><Link href="/" className="login-back">← Volver al inicio</Link><div className="login-form-heading"><span className="login-kicker">BIENVENIDO A HIDROMAR</span><h2>Iniciar sesión<span>.</span></h2><p>Ingresa tus datos para acceder al panel de gestión.</p></div>
      {modoCodigo ? <form className="login-real-form" onSubmit={entrarConCodigo}>{codigoEnviado ? <><p className="login-code-note">Si el correo está habilitado, recibirás un código para establecer tu contraseña.</p><label className="login-field"><span>Código recibido por correo</span><input name="otp" inputMode="numeric" autoComplete="one-time-code" placeholder="Código de verificación" required /></label><label className="login-field"><span>Nueva contraseña</span><input type="password" name="newPassword" autoComplete="new-password" minLength={8} required /></label></> : <label className="login-field"><span>Correo electrónico</span><input type="email" name="email" autoComplete="username" placeholder="nombre@ejemplo.com" required /></label>}<button type="submit" className="login-submit" disabled={cargando}>{cargando ? "Procesando…" : codigoEnviado ? "Establecer contraseña" : "Enviar código"} <span aria-hidden="true">→</span></button></form> : <form className="login-real-form" onSubmit={iniciarSesion}><label className="login-field"><span>Correo electrónico</span><input type="email" name="email" autoComplete="username" placeholder="nombre@ejemplo.com" required /></label><label className="login-field"><span>Contraseña</span><span className="login-password"><input type={mostrar ? "text" : "password"} name="password" autoComplete="current-password" placeholder="Ingresa tu contraseña" required /><button type="button" onClick={() => setMostrar(!mostrar)} aria-label={mostrar ? "Ocultar contraseña" : "Mostrar contraseña"} aria-pressed={mostrar}>{mostrar ? "Ocultar" : "Mostrar"}</button></span></label><button type="submit" className="login-submit" disabled={cargando}>{cargando ? "Ingresando…" : "Iniciar sesión"} <span aria-hidden="true">→</span></button></form>}
      {mensaje && <p className="login-feedback" role="status">{mensaje}</p>}<button className="login-mode-switch" type="button" onClick={() => { setModoCodigo(!modoCodigo); setCodigoEnviado(false); setCorreoCodigo(""); setMensaje(""); }} disabled={cargando}>{modoCodigo ? "Volver a iniciar sesión" : "Establecer o recuperar contraseña"}</button>
      <div className="login-help">¿Necesitas ayuda para ingresar?<br /><strong>Contacta al administrador del sistema.</strong></div></div><div className="login-bottom">HIDROMAR <span>·</span> Panel de gestión</div></section>;
}
