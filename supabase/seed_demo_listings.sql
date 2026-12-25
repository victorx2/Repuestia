-- Datos de prueba SIN cuentas demo (seguro tras 001+002+003).
-- No crea usuarios ni contraseñas. Solo locales + catálogo para probar búsqueda.
-- Ejecutar en SQL Editor cuando la base esté vacía o quieras resetear estos IDs.

delete from public.listings where dealer_id in (
  'b1111111-1111-1111-1111-111111111111',
  'b2222222-2222-2222-2222-222222222222',
  'b3333333-3333-3333-3333-333333333333'
);
delete from public.dealers where id in (
  'b1111111-1111-1111-1111-111111111111',
  'b2222222-2222-2222-2222-222222222222',
  'b3333333-3333-3333-3333-333333333333'
);

insert into public.dealers (id, user_id, business_name, phone, address, state, city) values
(
  'b1111111-1111-1111-1111-111111111111',
  null,
  'Auto Partes El Centro',
  '0412-5550101',
  'Calle Constitución, Local 12',
  'Carabobo',
  'Valencia'
),
(
  'b2222222-2222-2222-2222-222222222222',
  null,
  'Repuestos Cagua Express',
  '0414-5550202',
  'Av. Principal, Galpón 3',
  'Aragua',
  'Cagua'
),
(
  'b3333333-3333-3333-3333-333333333333',
  null,
  'Automotriz La Candelaria',
  '0424-5550303',
  'Esquina Candilito, Local 5',
  'Distrito Capital',
  'Caracas'
);

insert into public.listings (dealer_id, part_number, name, brand, model, observation) values
('b1111111-1111-1111-1111-111111111111', 'FILTRO-ACEITE-WIX51515', 'Filtro de aceite', 'WIX', 'Sedan 1.6', 'Nuevo'),
('b1111111-1111-1111-1111-111111111111', 'PASTILLA-FREN-D1060', 'Pastillas de freno delanteras', 'Bendix', 'Compacto', 'Nuevo'),
('b1111111-1111-1111-1111-111111111111', 'BUJIA-NGK-BKR6E', 'Bujía iridium', 'NGK', '4 cil', 'Nuevo'),
('b2222222-2222-2222-2222-222222222222', 'FILTRO-ACEITE-WIX51515', 'Filtro de aceite', 'WIX', 'Sedan 1.6', 'Nuevo'),
('b2222222-2222-2222-2222-222222222222', 'BUJIA-NGK-BKR6E', 'Bujía', 'NGK', '4 cil', 'Usado en perfectas condiciones'),
('b2222222-2222-2222-2222-222222222222', 'PASTILLA-FREN-D1060', 'Pastillas de freno', 'Akebono', 'Compacto', 'Nuevo'),
('b3333333-3333-3333-3333-333333333333', 'FILTRO-ACEITE-WIX51515', 'Filtro de aceite', 'Mann', 'Sedan 1.6', 'Nuevo'),
('b3333333-3333-3333-3333-333333333333', 'CORREA-GATES-K060840', 'Correa serpentina', 'Gates', 'Universal', 'Nuevo'),
('b3333333-3333-3333-3333-333333333333', 'DISCO-FREN-31267', 'Disco de freno', 'Raybestos', 'Delantero', 'Nuevo');
