import "server-only";
import { connection } from "next/server";
import { getAuth } from "@/app/api/_lib/neonAuth";
import { getDb } from "@/app/api/_lib/db";
import { esRol, tienePermiso } from "@/app/api/_lib/permisos";
import type { Permiso, Rol } from "@/lib/tipos/permisos";

export type Acceso =
  | { estado: "permitido"; rol: Rol; usuarioId: string; perfilId: string }
  | { estado: "sin-sesion" }
  | { estado: "denegado" }
  | { estado: "no-disponible" };

/** Consulta el perfil en cada solicitud; nunca usa roles enviados por el cliente. */
export async function verificarAcceso(permiso: Permiso): Promise<Acceso> {
  await connection();
  try {
    const { data: session } = await getAuth().getSession();
    if (!session?.user?.id) return { estado: "sin-sesion" };
    const sql = getDb();
    const perfiles =
      await sql`SELECT id, role, active FROM app_user WHERE neon_auth_user_id = ${session.user.id} LIMIT 1`;
    const perfil = perfiles[0];
    if (
      !perfil ||
      perfil.active !== true ||
      !esRol(perfil.role) ||
      !tienePermiso(perfil.role, permiso)
    ) {
      return { estado: "denegado" };
    }
    return {
      estado: "permitido",
      rol: perfil.role,
      usuarioId: session.user.id,
      perfilId: String(perfil.id),
    };
  } catch (error) {
    console.error(
      "No se pudo verificar el perfil de acceso",
      error instanceof Error ? error.message : "Error desconocido",
    );
    return { estado: "no-disponible" };
  }
}
