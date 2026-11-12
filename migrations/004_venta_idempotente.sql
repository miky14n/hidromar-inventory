-- Evita duplicar una venta si una solicitud se reintenta.
BEGIN;
ALTER TABLE public.sale ADD COLUMN request_key uuid UNIQUE;
COMMIT;
