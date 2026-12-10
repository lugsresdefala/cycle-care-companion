import { Link } from "react-router-dom";
import { CalculatorLanding } from "@/components/CalculatorLanding";
import GlobalFooter from "@/components/GlobalFooter";
import JsonLd from "@/components/JsonLd";
import { PublicArticle } from "@/components/PublicArticle";
import { PAGES } from "@/content/pages";
import { SITE } from "@/content/site";
import { structuredData } from "@/content/structured-data";
import type { PublicPage } from "@/content/types";

const CALCULATORS = PAGES.filter((page) => page.kind === "calculator");

function StaticHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background shadow-sm">
      <div className="container mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img src="/icon-192.png" alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
          <span className="font-display text-base font-semibold leading-none tracking-tight text-foreground">
            {SITE.name}
          </span>
        </Link>
        <nav aria-label="Navegação principal" className="flex items-center gap-4 text-xs text-foreground">
          <Link to="/">Calculadoras</Link>
          <Link to="/pricing">Planos</Link>
          <Link to="/sign-in">Entrar</Link>
        </nav>
      </div>
    </header>
  );
}

function PageBody({ page }: { page: PublicPage }) {
  if (page.kind === "calculator" && page.access !== "livre") {
    return <CalculatorLanding page={page} />;
  }

  return (
    <div className="container mx-auto max-w-2xl space-y-10 px-4 pb-20 pt-8 md:pt-12">
      <div className="space-y-3">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl">{page.h1}</h1>
        <p className="text-base leading-relaxed text-muted-foreground">{page.lead}</p>
      </div>

      {page.kind === "home" && (
        <nav aria-label="Calculadoras" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {CALCULATORS.map((calculator) => (
            <Link key={calculator.path} to={calculator.path} className="glass-card block p-5">
              <span className="block font-display text-sm font-semibold text-foreground">{calculator.h1}</span>
              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{calculator.lead}</span>
            </Link>
          ))}
        </nav>
      )}

      {page.kind === "calculator" && (
        <p className="text-sm text-muted-foreground">
          A calculadora está carregando. Se ela não aparecer, ative o JavaScript do navegador.
        </p>
      )}

      <PublicArticle page={page} />
    </div>
  );
}

/**
 * HTML da página pública para quem não executa JavaScript: rastreadores de busca
 * e de assistentes de IA. O aplicativo substitui este conteúdo ao carregar.
 */
export function StaticPage({ page }: { page: PublicPage }) {
  return (
    <div id="prerender" className="min-h-screen bg-background">
      <JsonLd data={structuredData(page)} />
      <StaticHeader />
      <main>
        <PageBody page={page} />
      </main>
      <footer className="container mx-auto flex max-w-4xl flex-wrap justify-center gap-x-4 gap-y-1.5 px-4 text-xs text-muted-foreground">
        <Link to="/termos">Termos de Uso</Link>
        <Link to="/privacidade">Política de Privacidade</Link>
      </footer>
      <GlobalFooter />
    </div>
  );
}
