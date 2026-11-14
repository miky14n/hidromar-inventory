-- Registro manual de comprobantes reales; no modifica ventas ni emite facturas.
BEGIN;
CREATE TABLE IF NOT EXISTS invoice_record (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  invoice_number text NOT NULL CHECK (length(trim(invoice_number)) BETWEEN 1 AND 80),
  product_name text NOT NULL CHECK (length(trim(product_name)) BETWEEN 1 AND 200),
  invoice_date date NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  created_by bigint NOT NULL REFERENCES app_user(id)
);
CREATE INDEX IF NOT EXISTS invoice_record_created_at_idx ON invoice_record (created_at DESC, id DESC);
COMMIT;
