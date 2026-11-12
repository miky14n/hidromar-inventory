-- Registrar quién confirmó la recepción sin alterar traspasos existentes.
BEGIN;
ALTER TABLE public.transfer ADD COLUMN confirmed_by bigint REFERENCES public.app_user(id);
ALTER TABLE public.transfer ADD COLUMN confirmed_at timestamptz;
COMMIT;
