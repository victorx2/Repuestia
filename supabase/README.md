# Supabase setup (Repuestia)

1. Create project at https://supabase.com
2. Run SQL in order (SQL Editor):
   - `migrations/001_init.sql`
   - `migrations/002_dealers_user_id_admin.sql`
   - `migrations/003_directory_stats.sql`
3. Auth → Email enabled (disable confirm email only for local/quick ops)
4. Copy project URL + anon key into `apps/web/.env` **and** Vercel env
5. Set your user `app_metadata.role` to `admin` for Operador
6. Optional data:
   - `seed_demo_listings.sql` — locales + catálogo de prueba (**sin** usuarios demo)
   - `seed.sql` — full demo with login accounts (**dev only**, never client prod)
7. Optional ops scripts:
   - `ops_confirm_admin_email.sql` — replace placeholder email, then run
   - `ops_switch_to_automotive.sql` — niche switch helper
