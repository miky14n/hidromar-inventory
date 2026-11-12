import { neon, Pool } from "@neondatabase/serverless";

/** Consultas de servidor con la conexión agrupada de Neon. */
export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL no está configurada.");
  return neon(url);
}

/** Para operaciones que necesitan varias consultas en una sola transacción. */
export function getPool() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL no está configurada.");
  return new Pool({ connectionString: url });
}
