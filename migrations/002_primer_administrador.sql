-- Ejecutar con psql -v auth_user_id='IDENTIFICADOR_VERIFICADO_EN_NEON_AUTH'.
-- Solo crea el primer perfil; no modifica ni reactiva perfiles existentes.
BEGIN;
INSERT INTO app_user (neon_auth_user_id, role)
SELECT :'auth_user_id', 'admin'
WHERE NOT EXISTS (SELECT 1 FROM app_user)
ON CONFLICT (neon_auth_user_id) DO NOTHING;
COMMIT;
