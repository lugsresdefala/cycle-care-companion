import { Link } from "react-router-dom";
import { PublicArticle } from "@/components/PublicArticle";
import { buttonVariants } from "@/components/ui/button";
import type { Access, PublicPage } from "@/content/types";
import { cn } from "@/lib/utils";

const ACCESS_TEXT: Record<Exclude<Access, "livre">, string> = {
  conta: "O cadastro dá direito a três cálculos de biometria, válidos por três dias.",
  clinico: "Esta calculadora faz parte dos planos Clínico e Clínico Premium.",
};

/** Apresentação pública de uma calculadora que exige conta. */
export function CalculatorLanding({ page }: { page: PublicPage }) {
  const needsPlan = page.access === "clinico";

  return (
    <div className="container mx-auto max-w-2xl space-y-10 px-4 pb-20 pt-8 md:pt-12">
      <div className="space-y-3">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-primary sm:text-3xl">{page.h1}</h1>
        <p className="text-base leading-relaxed text-muted-foreground">{page.lead}</p>
      </div>

      <div className="glass-card-static space-y-4 p-5">
        {page.access && page.access !== "livre" && (
          <p className="text-sm text-foreground">{ACCESS_TEXT[page.access]}</p>
        )}
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            to={needsPlan ? "/pricing" : "/sign-up"}
            className={cn(buttonVariants({ variant: "default" }), "flex-1 sm:flex-none")}
          >
            {needsPlan ? "Ver planos" : "Criar conta"}
          </Link>
          <Link to="/sign-in" className={cn(buttonVariants({ variant: "outline" }), "flex-1 sm:flex-none")}>
            Já tenho conta
          </Link>
        </div>
        <p className="text-xs text-muted-foreground">
          Sem cadastro:{" "}
          <Link to="/gestational" className="text-accent underline underline-offset-2">
            idade gestacional e DPP
          </Link>
          .
        </p>
      </div>

      <PublicArticle page={page} />
    </div>
  );
}
