BEGIN;
-- Una caja lógica activa por tienda; cada vendedor puede tener su sesión abierta.
CREATE UNIQUE INDEX cash_register_one_active_per_location ON public.cash_register (location_id) WHERE active;
CREATE UNIQUE INDEX cash_session_one_open_per_user_register ON public.cash_session (cash_register_id, opened_by) WHERE status = 'open';
-- Cada movimiento en efectivo se vincula una sola vez a una operación en una sesión.
CREATE UNIQUE INDEX cash_movement_unique_operation ON public.cash_movement (cash_session_id, operation_id, payment_method, direction);
COMMIT;
