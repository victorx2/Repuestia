export function SetupBanner() {
  const isProd = import.meta.env.PROD;

  if (isProd) {
    return (
      <div className="setup-banner" role="status">
        <strong>Servicio temporalmente no disponible.</strong> Estamos
        terminando la conexión con la base de datos. Intenta de nuevo en unos
        minutos.
      </div>
    );
  }

  return (
    <div className="setup-banner">
      <strong>Falta conectar Supabase.</strong> Define{" "}
      <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_ANON_KEY</code> en{" "}
      <code>apps/web/.env</code> (ver <code>.env.example</code>).
    </div>
  );
}
