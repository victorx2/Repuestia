# Repuestia (BuscaRepuesto — nicho automotriz)

Directorio multi-local de **repuestos automotrices**: busca código → locales con teléfono / WhatsApp. **100% gratis · sin membresía.** El activo es la base de datos (`dealers` + `listings`).

> No es un directorio de rodamientos industriales.

## Monorepo

```text
apps/web              # Vite + React (UI)
packages/shared       # tipos, CSV, estados, búsqueda
supabase/             # migraciones + seed (solo dev)
```

## Setup Supabase

1. Crea un proyecto en https://supabase.com
2. SQL Editor → ejecuta en orden:
   - `supabase/migrations/001_init.sql`
   - `supabase/migrations/002_dealers_user_id_admin.sql`
   - `supabase/migrations/003_directory_stats.sql`
3. (Opcional, solo entornos vacíos de **dev**) `supabase/seed.sql` — **nunca en producción de cliente**
4. Authentication → Email: activa; para operar rápido, desactiva “Confirm email”
5. Copia URL y **anon** key → `apps/web/.env`:

```bash
cp apps/web/.env.example apps/web/.env
# VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY
```

6. Vercel: mismas variables (Production + Preview) y **redeploy** (Vite hornea `VITE_*` en el build).

### Rol operador (obligatorio para llenar BD)

1. Crea tu usuario (registro normal o Auth → Users → Invite/Add).
2. Authentication → Users → tu usuario → **Raw App Meta Data**:

```json
{"role":"admin"}
```

3. Abre la app en `#operador` (ej. `https://tu-dominio/#operador`), entra con ese email/clave.
4. Importa CSV o Excel (`.xlsx` / `.xls`) de **locales** y luego de **catálogo**.

Plantillas CSV en la pantalla Operador.

## Deploy (producción)

Proyecto Vercel recomendado: **`repuestia-web`**.

| Opción Root Directory | Archivo que usa |
|-----------------------|-----------------|
| `apps/web` (actual)   | `apps/web/vercel.json` |
| raíz del repo         | `vercel.json` |

Variables obligatorias en Vercel (Production + Preview + Development):

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Tras cambiar env → **Redeploy**. URL: https://repuestia-web.vercel.app

### Dominio propio

1. Vercel → proyecto `repuestia-web` → Settings → Domains → Add
2. Apunta DNS (A/CNAME) según indique Vercel
3. Cuando quieras SEO público, quita `noindex` en `apps/web/index.html`, `robots.txt` y headers de `vercel.json`

### Checklist go-live

- [ ] Migraciones `001` + `002` + `003` aplicadas en el proyecto Supabase de prod
- [ ] (Opcional) `supabase/seed_demo_listings.sql` para datos de prueba sin usuarios demo
- [ ] Env en Vercel + redeploy; la home **no** muestra banner de setup
- [ ] Usuario admin con `role: admin` y acceso a `#operador`
- [ ] Al menos 1 local + códigos (CSV/Excel) o seed de prueba
- [ ] `seed.sql` (con cuentas demo) **no** ejecutado en prod de cliente
- [ ] (Opcional) Dominio propio + quitar `noindex` cuando quieras SEO público
- [ ] (Opcional) Activar “Confirm email” en Auth cuando dejes de operar en modo rápido

## Local

```bash
npm install
npm run dev
```

Build: `npm run build`

## Flujo

| Pantalla | Función |
|----------|---------|
| **Buscar** | Código + estado → Llamar / WhatsApp → catálogo del local |
| **Soy repuestero** | Registro gratis + CSV/Excel (canal secundario) |
| **Operador** (`#operador`) | Tú llenas la BD a granel (admin) |
| **Privacidad / Términos** | `#privacidad` · `#terminos` |

## Smoke checklist

1. Migración `002` + `003` aplicadas y `role: admin` en tu user.
2. Operador: importar 1 local + códigos (CSV o Excel) → stats suben.
3. Buscar un código → Llamar / WhatsApp abren.
4. Redeploy Vercel tras cambios de código o de env Vite.
