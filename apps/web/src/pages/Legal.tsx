import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
  onBack: () => void;
};

export function LegalPage({ title, children, onBack }: Props) {
  return (
    <section className="legal-page">
      <button type="button" className="btn-ghost catalog-back" onClick={onBack}>
        ← Volver
      </button>
      <header className="panel-head">
        <h2>{title}</h2>
      </header>
      <div className="legal-body">{children}</div>
    </section>
  );
}

export function PrivacidadContent() {
  return (
    <>
      <p>
        Repuestia es un directorio que conecta a quien busca un repuesto con
        locales que lo tienen listado. No intermediamos pagos ni entregas.
      </p>
      <h3>Datos que mostramos</h3>
      <p>
        Nombre del local, teléfono, dirección, estado, ciudad y catálogo de
        códigos/piezas. Esos datos se publican para contacto directo
        (llamada o WhatsApp).
      </p>
      <h3>Cuentas de repuesteros</h3>
      <p>
        Si te registras, usamos tu email y contraseña vía Supabase Auth para
        administrar tu perfil y catálogo. No vendemos tus datos a terceros.
      </p>
      <h3>Contacto</h3>
      <p>
        Para solicitudes de acceso, corrección o baja de datos publicados,
        escribe a quien opere la instancia (configura un correo de soporte con
        tu dominio).
      </p>
    </>
  );
}

export function TerminosContent() {
  return (
    <>
      <p>
        Al usar Repuestia aceptas que la plataforma es un directorio informativo.
        El precio, la disponibilidad y la garantía se acuerdan entre comprador y
        local.
      </p>
      <h3>Uso permitido</h3>
      <ul>
        <li>Buscar códigos y contactar locales de forma legítima.</li>
        <li>
          Publicar solo información veraz de tu negocio si eres repuestero u
          operador.
        </li>
        <li>No hacer scraping masivo ni spam a los teléfonos publicados.</li>
      </ul>
      <h3>Responsabilidad</h3>
      <p>
        No garantizamos stock en tiempo real. Los listados los cargan operadores
        o locales; pueden estar desactualizados.
      </p>
      <h3>Servicio gratis</h3>
      <p>
        La búsqueda para el público es gratuita y sin membresía en esta
        versión del producto.
      </p>
    </>
  );
}
