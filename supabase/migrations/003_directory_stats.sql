-- Stats agregadas (evita traer todas las filas al cliente)
-- Ejecutar en SQL Editor DESPUÉS de 001 + 002.

create or replace function public.directory_stats()
returns json
language sql
stable
security invoker
set search_path = public
as $$
  select json_build_object(
    'dealers', (select count(*)::int from public.dealers),
    'listings', (select count(*)::int from public.listings),
    'codes', (
      select count(distinct upper(part_number))::int
      from public.listings
    ),
    'states', (
      select count(distinct state)::int
      from public.dealers
      where coalesce(state, '') <> ''
    ),
    'with_listings', (
      select count(distinct dealer_id)::int
      from public.listings
    ),
    'last_updated', greatest(
      coalesce(
        (select max(updated_at) from public.dealers),
        'epoch'::timestamptz
      ),
      coalesce(
        (select max(created_at) from public.listings),
        'epoch'::timestamptz
      )
    )
  );
$$;

grant execute on function public.directory_stats() to anon, authenticated;

create or replace function public.listing_counts_by_dealer()
returns json
language sql
stable
security invoker
set search_path = public
as $$
  select coalesce(
    (
      select json_object_agg(dealer_id::text, cnt)
      from (
        select dealer_id, count(*)::int as cnt
        from public.listings
        group by dealer_id
      ) t
    ),
    '{}'::json
  );
$$;

grant execute on function public.listing_counts_by_dealer() to anon, authenticated;
