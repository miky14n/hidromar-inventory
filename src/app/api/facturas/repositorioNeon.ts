import "server-only";
import { getDb } from "@/app/api/_lib/db";
import type { Factura, RepositorioFacturas } from "./dominio";
export const repositorioFacturas: RepositorioFacturas = {
  async listar() {
    const sql = getDb();
    return (await sql`SELECT id::text AS id, invoice_number AS numero, product_name AS producto, invoice_date::text AS fecha, (created_at AT TIME ZONE 'America/La_Paz')::date::text AS registrada, COALESCE(status_register, false) AS atendida, (acknowledged_at AT TIME ZONE 'America/La_Paz')::date::text AS "fechaAtencion" FROM invoice_record ORDER BY created_at DESC, id DESC LIMIT 100`) as Factura[];
  },
  async avisos() {
    const sql = getDb();
    return (await sql`SELECT id::text AS id, invoice_number AS numero, product_name AS producto, invoice_date::text AS fecha, (created_at AT TIME ZONE 'America/La_Paz')::date::text AS registrada, COALESCE(status_register, false) AS atendida, (acknowledged_at AT TIME ZONE 'America/La_Paz')::date::text AS "fechaAtencion" FROM invoice_record WHERE COALESCE(status_register, false) = false AND invoice_date < date_trunc('month', now() AT TIME ZONE 'America/La_Paz')::date ORDER BY invoice_date ASC, id ASC LIMIT 100`) as Factura[];
  },
  async atender(id, usuarioId, fechaAtencion) {
    const sql = getDb();
    const filas =
      await sql`UPDATE invoice_record SET status_register=true, acknowledged_at=now(), acknowledged_by=${usuarioId}::bigint WHERE id=${id}::bigint AND ${fechaAtencion} = (now() AT TIME ZONE 'America/La_Paz')::date::text AND COALESCE(status_register, false) = false AND invoice_date < date_trunc('month', now() AT TIME ZONE 'America/La_Paz')::date RETURNING id`;
    return filas.length > 0;
  },
  async registrar(f) {
    const sql = getDb();
    await sql`INSERT INTO invoice_record (invoice_number, product_name, invoice_date, created_by, status_register) VALUES (${f.numero}, ${f.producto}, ${f.fecha}::date, ${f.usuarioId}::bigint, false)`;
  },
};
