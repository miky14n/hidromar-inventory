import "server-only";
import { getDb, getPool } from "@/app/api/_lib/db";
import { getAuth } from "@/app/api/_lib/neonAuth";
import type { RepositorioUsuarios } from "./dominio";
export const repositorioUsuarios: RepositorioUsuarios = {
  async tiendas() {
    const sql = getDb();
    return await sql`SELECT id::text AS id, name AS nombre FROM location WHERE active AND location_type='store' ORDER BY name, id` as {id: string; nombre: string}[];
  },
  async listar() {
    const sql = getDb();
    return sql`SELECT a.id::text AS id, COALESCE(NULLIF(u.name,''), 'Usuario #' || a.id::text) AS nombre, COALESCE(u.email,'') AS correo, a.role AS rol, a.active AS activo, a.preferred_store_id::text AS "tiendaHabitualId" FROM app_user a LEFT JOIN neon_auth."user" u ON u.id::text=a.neon_auth_user_id ORDER BY a.id DESC LIMIT 200`;
  },
  async actualizar(actorId, usuarioId, cambio) {
    const pool = getPool();
    const db = await pool.connect();
    try {
      await db.query("BEGIN");
      await db.query("SELECT pg_advisory_xact_lock(72134002)");
      const actor = await db.query("SELECT id FROM app_user WHERE id=$1 AND role='owner' AND active", [actorId]);
      if (!actor.rows.length) { await db.query("ROLLBACK"); return { ok: false, mensaje: "Tu cuenta ya no tiene permiso para gestionar usuarios." }; }
      const asignar = Object.hasOwn(cambio, "tiendaHabitualId");
      if (asignar && cambio.tiendaHabitualId) {
        const valida = await db.query("SELECT 1 FROM location WHERE id=$1 AND location_type='store' AND active", [cambio.tiendaHabitualId]);
        if (!valida.rows.length) { await db.query("ROLLBACK"); return { ok: false, mensaje: "Selecciona una tienda activa." }; }
      }
      const usuario = await db.query("UPDATE app_user SET role=COALESCE($1,role), active=COALESCE($2,active), preferred_store_id=CASE WHEN COALESCE($1,role) <> 'seller' THEN NULL WHEN $4::boolean THEN $5::bigint ELSE preferred_store_id END WHERE id=$3 AND (NOT $4::boolean OR role='seller') RETURNING id", [cambio.rol ?? null, cambio.activo ?? null, usuarioId, asignar, cambio.tiendaHabitualId ?? null]);
      await db.query("COMMIT");
      return usuario.rows.length ? { ok: true, mensaje: "Usuario actualizado." } : { ok: false, mensaje: "El usuario ya no existe." };
    } catch (error) { await db.query("ROLLBACK"); throw error; }
    finally { db.release(); await pool.end(); }
  },
  async crear(usuario) {
    const sql = getDb();
    if (usuario.tiendaHabitualId) {
      const tiendas = await sql`SELECT id FROM location WHERE id=${usuario.tiendaHabitualId}::bigint AND location_type='store' AND active`;
      if (!tiendas.length) return { ok: false, mensaje: "Selecciona una tienda activa." };
    }
    const existentes = await sql`SELECT u.id::text AS id, a.id::text AS perfil FROM neon_auth."user" u LEFT JOIN app_user a ON a.neon_auth_user_id=u.id::text WHERE lower(u.email)=lower(${usuario.correo}) LIMIT 1`;
    if (existentes[0]?.perfil) return { ok: false, mensaje: "Ya existe un usuario de Hidromar con ese correo." };
    let id = existentes[0]?.id as string | undefined;
    if (!id) {
      // El proxy del SDK soporta admin.createUser, aunque esta versión no lo tipa.
      const administrador = getAuth().admin as { createUser(datos: { email: string; name: string; role: "user" }): Promise<{ data: { user: { id: string } } | null; error: { status?: number } | null }> };
      const respuesta = await administrador.createUser({ email: usuario.correo, name: usuario.nombre, role: "user" });
      if (respuesta.error || !respuesta.data?.user?.id) return { ok: false, mensaje: "Neon Auth no permitió crear la cuenta. Comprueba que tu cuenta tenga el rol administrador de Neon Auth e inténtalo de nuevo." };
      id = respuesta.data.user.id;
    }
    try {
      const filas = await sql`INSERT INTO app_user (neon_auth_user_id, role, preferred_store_id) VALUES (${id}, ${usuario.rol}, ${usuario.tiendaHabitualId ?? null}::bigint) ON CONFLICT (neon_auth_user_id) DO NOTHING RETURNING id`;
      if (!filas.length) return { ok: false, mensaje: "Este usuario ya tiene un perfil en Hidromar." };
    } catch {
      return { ok: false, mensaje: "La identidad existe, pero no se pudo crear el perfil de Hidromar. Vuelve a intentarlo con el mismo correo." };
    }
    return { ok: true, mensaje: "Usuario creado. Debe establecer su contraseña desde la pantalla de inicio de sesión." };
  },
};
