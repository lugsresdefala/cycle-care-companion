import type { ReactNode } from "react";
import { useEffect } from "react";
import { CalculatorLanding } from "@/components/CalculatorLanding";
import { PublicPageMeta } from "@/components/PublicPageMeta";
import { getPage } from "@/content/pages";
import { useAuth } from "@/hooks/useAuth";

const SESSION_HINT_KEY = "idalia:sessao";

/** Lembra que este navegador já entrou na conta, para não piscar a página pública. */
function hadSession(): boolean {
  try {
    return window.localStorage.getItem(SESSION_HINT_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberSession(signedIn: boolean) {
  try {
    if (signedIn) window.localStorage.setItem(SESSION_HINT_KEY, "1");
    else window.localStorage.removeItem(SESSION_HINT_KEY);
  } catch {
    // Navegador sem armazenamento: a página pública aparece até a sessão carregar.
  }
}

interface CalculatorGateProps {
  /** Rota da calculadora; define o conteúdo público exibido a quem não entrou. */
  path: string;
  children: ReactNode;
}

/** Mostra a calculadora a quem entrou na conta e a página pública aos demais. */
export function CalculatorGate({ path, children }: CalculatorGateProps) {
  const { user, loading } = useAuth();
  const signedIn = !!user;

  useEffect(() => {
    if (!loading) rememberSession(signedIn);
  }, [loading, signedIn]);

  if (signedIn) return <>{children}</>;

  if (loading && hadSession()) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-sm text-muted-foreground">Carregando...</div>
      </div>
    );
  }

  const page = getPage(path);
  return (
    <>
      <PublicPageMeta page={page} />
      <CalculatorLanding page={page} />
    </>
  );
}
