-- Confirmar email del operador (necesario si Confirm email está activo)
-- Reemplaza YOUR_ADMIN_EMAIL@example.com por el email del operador.

update auth.users
set
  email_confirmed_at = coalesce(email_confirmed_at, now()),
  confirmed_at = coalesce(confirmed_at, now())
where email = 'YOUR_ADMIN_EMAIL@example.com';

-- Verificar
select email, raw_app_meta_data->>'role' as role, email_confirmed_at
from auth.users
where email = 'YOUR_ADMIN_EMAIL@example.com';
