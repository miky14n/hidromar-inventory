-- Requiere invoice_record creada por 006 o por el script equivalente.
-- Conserva las columnas históricas de la migración 007, si ya existen.
BEGIN;
ALTER TABLE invoice_record ADD COLUMN IF NOT EXISTS status_register boolean;
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = 'invoice_record' AND column_name = 'acknowledged_at') THEN
    EXECUTE 'UPDATE invoice_record SET status_register = true WHERE acknowledged_at IS NOT NULL AND status_register IS NOT TRUE';
  END IF;
END $$;
UPDATE invoice_record SET status_register = false WHERE status_register IS NULL;
ALTER TABLE invoice_record ALTER COLUMN status_register SET DEFAULT false;
ALTER TABLE invoice_record ALTER COLUMN status_register SET NOT NULL;
COMMIT;
