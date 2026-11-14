-- Requiere 006_registro_facturas.sql. Conserva quién atendió cada aviso.
BEGIN;
ALTER TABLE invoice_record ADD COLUMN IF NOT EXISTS acknowledged_at timestamptz;
ALTER TABLE invoice_record ADD COLUMN IF NOT EXISTS acknowledged_by bigint REFERENCES app_user(id);
COMMIT;
