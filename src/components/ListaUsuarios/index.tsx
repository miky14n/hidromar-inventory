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
  return <article className="flex flex-wrap items-center gap-3 border-b border-[#edf2f7] py-4"><div className="grid h-[42px] w-[42px] flex-none place-items-center rounded-xl bg-[#eaf3ff] font-extrabold text-[#0759bd]" aria-hidden="true">{usuario.nombre.charAt(0).toUpperCase()}</div><div className="min-w-0 flex-1 [&_strong]:block [&_strong]:text-[13px] [&_strong]:text-[#24496f] [&_strong]:[overflow-wrap:anywhere] [&_small]:mt-[5px] [&_small]:block [&_small]:text-[11px] [&_small]:text-[#8295aa] [&_small]:[overflow-wrap:anywhere]"><strong>{usuario.nombre}{propio ? " (tú)" : ""}</strong><small>{usuario.correo || `Usuario #${usuario.id}`}</small><small className={usuario.activo ? "text-[#27845c]!" : "text-[#a56666]!"}>{usuario.activo ? "● Activo" : "● Inactivo"}</small></div>{propio ? <span className="inline-block rounded-[20px] bg-[#fff5dd] px-2.5 py-1.5 text-[10px] font-bold text-[#987016]">Propietario</span> : <div className="flex flex-wrap items-center justify-end gap-[7px] max-[600px]:w-full max-[600px]:justify-start max-[600px]:pl-[54px] [&_select]:min-h-9 [&_select]:rounded-[7px] [&_select]:border [&_select]:border-[#d9e5f1] [&_select]:bg-white [&_select]:px-[9px] [&_select]:py-[7px] [&_select]:text-[11px] [&_select]:text-[#245888] [&_button]:min-h-9 [&_button]:cursor-pointer [&_button]:rounded-[7px] [&_button]:border [&_button]:border-[#d9e5f1] [&_button]:bg-white [&_button]:px-[9px] [&_button]:py-[7px] [&_button]:text-[11px] [&_button]:font-bold [&_button]:text-[#245888] [&_button:disabled]:cursor-not-allowed [&_button:disabled]:opacity-45"><label><span className="sr-only">Rol de {usuario.nombre}</span><select value={rol} disabled={ocupado} onChange={e => setRol(e.target.value as Rol)}><option value="seller">Vendedor</option><option value="admin">Administrador</option><option value="owner">Propietario</option></select></label><button type="button" disabled={ocupado || rol === usuario.rol} onClick={() => void actualizar({ rol })}>Guardar rol</button><button type="button" disabled={ocupado} onClick={() => void actualizar({ activo: !usuario.activo })}>{usuario.activo ? "Desactivar" : "Activar"}</button></div>}{mensaje && <p className="ml-[54px]! w-full text-[11px]! text-[#526e89]!" role="status">{mensaje}</p>}</article>;
}

export default function ListaUsuarios() {
  const { datos, error } = useDatos<DatosLista>("/api/usuarios/lista");
  return <section className="mb-[18px] rounded-2xl border border-[#e0ebf5] bg-white p-6 shadow-[0_8px_25px_#123b680a] max-[600px]:p-[17px]"><div className="mb-5 flex items-start justify-between gap-[15px] max-[600px]:flex-col [&_h2]:my-1.5! [&_h2]:text-[19px]! [&_h2]:font-bold [&_p]:my-1.5! [&_p]:text-[13px]! [&_p]:leading-normal! [&_p]:text-[#71859b]!"><div><span className="text-[10px] font-extrabold tracking-[.09em] text-[#6885a5]">TU EQUIPO</span><h2>Usuarios registrados</h2><p>Gestiona los roles y el acceso. Se muestran hasta 200 registros.</p></div>{datos && <span className="whitespace-nowrap rounded-[30px] bg-[#e6f2ff] px-3.5 py-[9px] text-[11px] font-bold text-[#0b5cb4] max-[600px]:text-[9px]">{datos.usuarios.length} USUARIOS</span>}</div>{error ? <p role="alert" className="rounded-lg bg-[#fff0f2] p-3 text-xs! leading-normal text-[#a32c3f]!">{error}</p> : !datos ? <p className="py-5 text-[13px]! text-[#71859b]!">Cargando usuarios…</p> : <div className="border-t border-[#eaf0f6]">{datos.usuarios.length === 0 ? <p className="py-5 text-[13px]! text-[#71859b]!">Todavía no hay usuarios registrados.</p> : datos.usuarios.map(usuario => <FilaUsuario key={usuario.id} usuario={usuario} propio={usuario.id === datos.perfilId} />)}</div>}</section>;
}
