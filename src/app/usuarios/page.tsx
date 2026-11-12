"use client";
import { useState, type FormEvent } from "react";
import Navegacion from "@/components/Navegacion";
import ListaUsuarios from "@/components/ListaUsuarios";
import { useDatos } from "@/lib/api/useDatos";
import type { DatosUsuarios } from "@/lib/tipos/usuarios";

export default function UsuariosPage() {
  const { datos, error } = useDatos<DatosUsuarios>("/api/usuarios");
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [exito, setExito] = useState(false);
  async function crear(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const formulario = e.currentTarget, campos = new FormData(formulario);
    setGuardando(true); setMensaje(""); setExito(false);
    try {
      const respuesta = await fetch("/api/usuarios", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ nombre: campos.get("nombre"), correo: campos.get("correo"), rol: campos.get("rol") }) });
      const resultado = await respuesta.json() as { ok?: boolean; mensaje?: string };
      if (!respuesta.ok || !resultado.ok) { setMensaje(resultado.mensaje || "No se pudo crear el usuario."); return; }
      setMensaje(resultado.mensaje || "Usuario creado."); setExito(true); formulario.reset(); window.dispatchEvent(new Event("hidromar:actualizar"));
    } catch { setMensaje("No se pudo conectar. Consulta con el propietario antes de volver a intentar."); }
    finally { setGuardando(false); }
  }
  if (error) return <main className="content" role="alert">{error}</main>;
  if (!datos) return <main className="content" aria-live="polite">Cargando usuarios…</main>;
  return <div className="shell"><Navegacion actual="usuarios" permisos={datos.permisos}/><main className="main"><header className="topbar"><span>Hidromar <span className="crumb">/</span> <strong>Usuarios</strong></span><span className="top-tag">ACCESOS Y SEGURIDAD</span></header><div className="content usuarios-content">
    <div className="report-heading"><div><div className="eyebrow"><span/> EQUIPO HIDROMAR</div><h1>Usuarios y accesos</h1><p>Organiza quién puede ingresar y qué puede hacer en el sistema.</p></div><span className="report-private">◈ Acceso administrativo</span></div>
    <div className="usuarios-layout"><section className="report-panel usuario-form-panel"><div className="report-panel-head"><div><span className="report-kicker">NUEVA CUENTA</span><h2>Crear usuario</h2><p>Registra sus datos y selecciona el rol que tendrá en Hidromar.</p></div></div><form className="usuario-form" onSubmit={crear}><label>Nombre completo<input name="nombre" required minLength={2} maxLength={100} placeholder="Ej. María Pérez" autoComplete="off" /></label><label>Correo electrónico<input name="correo" type="email" required maxLength={254} placeholder="nombre@ejemplo.com" autoComplete="off" /></label><label>Rol<select name="rol" defaultValue="seller"><option value="seller">Vendedor</option><option value="admin">Administrador</option><option value="owner">Propietario</option></select></label><div className="usuario-note"><strong>Primer acceso</strong><p>La persona debe seleccionar «Establecer o recuperar contraseña» en el inicio de sesión y solicitar su código por correo.</p></div>{mensaje && <p role={exito ? "status" : "alert"} className={`usuario-feedback ${exito ? "success" : "failure"}`}>{mensaje}</p>}<button className="primary usuario-submit" type="submit" disabled={guardando}>{guardando ? "Creando usuario…" : "Crear usuario"} <span aria-hidden="true">→</span></button></form></section>
    {datos.permisos.includes("usuarios:gestionar") && <ListaUsuarios />}</div>
    <section className="usuario-roles"><div><strong>Vendedor</strong><p>Opera ventas, caja y traspasos, y consulta existencias.</p></div><div><strong>Administrador</strong><p>Gestiona el negocio y los reportes; puede crear usuarios.</p></div><div><strong>Propietario</strong><p>También puede consultar y gestionar los usuarios.</p></div></section><footer>HIDROMAR <span>·</span> Gestión de inventario</footer>
  </div></main></div>;
}
