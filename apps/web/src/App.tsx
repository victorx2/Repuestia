import { useEffect, useState } from "react";
import { AuthProvider, useAuth } from "./lib/AuthContext";
import { Buscar } from "./pages/Buscar";
import {
  LegalPage,
  PrivacidadContent,
  TerminosContent,
} from "./pages/Legal";
import { Operador } from "./pages/Operador";
import { Repuestero } from "./pages/Repuestero";

type Page = "buscar" | "repuestero" | "operador" | "privacidad" | "terminos";

function hashToPage(hash: string): Page | null {
  if (hash === "#operador") return "operador";
  if (hash === "#privacidad") return "privacidad";
  if (hash === "#terminos") return "terminos";
  return null;
}

function Shell() {
  const { isAdmin } = useAuth();
  const [page, setPage] = useState<Page>(() => {
    if (typeof window === "undefined") return "buscar";
    return hashToPage(window.location.hash) ?? "buscar";
  });

  useEffect(() => {
    const onHash = () => {
      const next = hashToPage(window.location.hash);
      if (next) setPage(next);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const want =
      page === "operador"
        ? "#operador"
        : page === "privacidad"
          ? "#privacidad"
          : page === "terminos"
            ? "#terminos"
            : "";
    if (want) {
      if (window.location.hash !== want) window.location.hash = want.slice(1);
      return;
    }
    if (
      window.location.hash === "#operador" ||
      window.location.hash === "#privacidad" ||
      window.location.hash === "#terminos"
    ) {
      history.replaceState(null, "", window.location.pathname);
    }
  }, [page]);

  const showOperadorTab = isAdmin || page === "operador";

  return (
    <div className="app">
      <header className="site-header">
        <div className="site-header-inner">
          <div className="brand-block">
            <div className="brand-logo" aria-hidden>
              <span>R</span>
            </div>
            <div className="brand-text">
              <div className="brand-name">Repuestia</div>
              <div className="brand-tagline">
                Automotriz · 100% gratis · llama al local
              </div>
            </div>
          </div>
        </div>
      </header>

      <nav className="tabs" aria-label="Secciones">
        <div className="tabs-inner">
          <button
            type="button"
            className={page === "buscar" ? "tab active" : "tab"}
            onClick={() => setPage("buscar")}
          >
            Buscar
          </button>
          <button
            type="button"
            className={page === "repuestero" ? "tab active" : "tab"}
            onClick={() => setPage("repuestero")}
          >
            Soy repuestero
            <span className="tab-sub"> · gratis</span>
          </button>
          {showOperadorTab && (
            <button
              type="button"
              className={page === "operador" ? "tab active" : "tab"}
              onClick={() => setPage("operador")}
            >
              Operador
            </button>
          )}
        </div>
      </nav>

      <main className="main">
        {page === "buscar" ? (
          <Buscar />
        ) : page === "repuestero" ? (
          <Repuestero />
        ) : page === "privacidad" ? (
          <LegalPage title="Privacidad" onBack={() => setPage("buscar")}>
            <PrivacidadContent />
          </LegalPage>
        ) : page === "terminos" ? (
          <LegalPage title="Términos de uso" onBack={() => setPage("buscar")}>
            <TerminosContent />
          </LegalPage>
        ) : (
          <Operador />
        )}
      </main>

      <footer className="site-footer">
        <div className="site-footer-inner">
          <p>
            <strong>Repuestia</strong> — directorio de repuestos automotrices.
            100% gratis · sin membresía · el precio se acuerda con el local.
          </p>
          <p className="site-footer-links">
            <button type="button" className="linkish" onClick={() => setPage("privacidad")}>
              Privacidad
            </button>
            <span aria-hidden>·</span>
            <button type="button" className="linkish" onClick={() => setPage("terminos")}>
              Términos
            </button>
          </p>
          <p className="site-footer-note">
            Los datos de locales (teléfono, dirección) se muestran para contacto
            directo comprador–vendedor. No somos intermediarios de la compra.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Shell />
    </AuthProvider>
  );
}
