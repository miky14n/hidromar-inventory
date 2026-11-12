"use client";
import { useState } from "react";
import { useDatos } from "@/lib/api/useDatos";
import type { ListaUsuarios as DatosLista, Usuario } from "@/lib/tipos/usuarios";
import type { Rol } from "@/lib/tipos/permisos";

function FilaUsuario({ usuario, propio }: { usuario: Usuario; propio: boolean }) {
  const [rol, setRol] = useState<Rol>(usuario.rol);
  const [ocupado, setOcupado] = useState(false);
  const [mensaje, setMensaje] = useState("");
  async function actualizar(cambio: { rol: Rol } | { activo: boolean }) {
    if ("activo" in cambio && !cambio.activo && !window.confirm(`¿Desactivar a ${usuario.nombre}? Ya no podrá operar en Hidromar y se conservará su historial.`)) return;
    setOcupado(true); setMensaje("");
    try {
      const respuesta = await fetch(`/api/usuarios/${usuario.id}`, { method: "PATCH", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cambio) });
      const resultado = await respuesta.json() as { ok?: boolean; mensaje?: string };
      if (!respuesta.ok || !resultado.ok) { setMensaje(resultado.mensaje || "No se pudo actualizar el usuario."); return; }
      setMensaje(resultado.mensaje || "Usuario actualizado."); window.dispatchEvent(new Event("hidromar:actualizar"));
    } catch { setMensaje("No se pudo conectar. Actualiza la lista antes de reintentar."); }
    finally { setOcupado(false); }
  }
  return <article className="usuario-item usuario-item-gestion"><div className="usuario-inicial" aria-hidden="true">{usuario.nombre.charAt(0).toUpperCase()}</div><div className="usuario-info"><strong>{usuario.nombre}{propio ? " (tú)" : ""}</strong><small>{usuario.correo || `Usuario #${usuario.id}`}</small><small className={usuario.activo ? "usuario-estado-activo" : "usuario-estado-inactivo"}>{usuario.activo ? "● Activo" : "● Inactivo"}</small></div>{propio ? <span className="usuario-role owner">Propietario</span> : <div className="usuario-controles"><label><span className="sr-only">Rol de {usuario.nombre}</span><select value={rol} disabled={ocupado} onChange={e => setRol(e.target.value as Rol)}><option value="seller">Vendedor</option><option value="admin">Administrador</option><option value="owner">Propietario</option></select></label><button type="button" disabled={ocupado || rol === usuario.rol} onClick={() => void actualizar({ rol })}>Guardar rol</button><button type="button" disabled={ocupado} onClick={() => void actualizar({ activo: !usuario.activo })}>{usuario.activo ? "Desactivar" : "Activar"}</button></div>}{mensaje && <p className="usuario-fila-feedback" role="status">{mensaje}</p>}</article>;
}

export default function ListaUsuarios() {
  const { datos, error } = useDatos<DatosLista>("/api/usuarios/lista");
  return <section className="report-panel usuario-lista"><div className="report-panel-head"><div><span className="report-kicker">TU EQUIPO</span><h2>Usuarios registrados</h2><p>Gestiona los roles y el acceso. Se muestran hasta 200 registros.</p></div>{datos && <span className="report-badge">{datos.usuarios.length} USUARIOS</span>}</div>{error ? <p role="alert" className="usuario-feedback failure">{error}</p> : !datos ? <p className="report-empty">Cargando usuarios…</p> : <div className="report-list">{datos.usuarios.length === 0 ? <p className="report-empty">Todavía no hay usuarios registrados.</p> : datos.usuarios.map(usuario => <FilaUsuario key={usuario.id} usuario={usuario} propio={usuario.id === datos.perfilId} />)}</div>}</section>;
}
