import type { ReactNode } from "react";

/** Margens e largura das calculadoras que não trazem contêiner próprio. */
export function CalculatorShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen pb-20">
      <div className="container mx-auto max-w-2xl px-4 pt-8 md:pt-12">{children}</div>
    </div>
  );
}
