-- Base inicial para perfiles de Hidromar. Ejecutar una sola vez en una rama
-- de prueba, con conexión directa, antes de aplicar en producción.
-- Es requisito para hidromar_schema.sql cuando app_user todavía no existe.
BEGIN;
CREATE TABLE app_user (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    neon_auth_user_id text NOT NULL UNIQUE CHECK (length(trim(neon_auth_user_id)) > 0),
    role text NOT NULL CHECK (role IN ('owner', 'admin', 'seller')),
    active boolean NOT NULL DEFAULT true
);
COMMIT;
