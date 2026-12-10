export type Block =
  | { kind: "p"; text: string }
  | { kind: "table"; caption: string; head: string[]; rows: string[][] }
  | { kind: "links"; items: { to: string; label: string }[] };

export interface Subsection {
  heading: string;
  blocks: Block[];
}

export interface Section extends Subsection {
  subsections?: Subsection[];
}

export interface Faq {
  question: string;
  blocks: Block[];
}

/**
 * Quem usa a calculadora:
 * - "livre": sem cadastro;
 * - "conta": exige conta, com cálculos de teste;
 * - "clinico": planos Clínico e Clínico Premium.
 */
export type Access = "livre" | "conta" | "clinico";

export interface PublicPage {
  path: string;
  kind: "home" | "calculator" | "info";
  access?: Access;
  /** Título sem o sufixo " | IDALIA Calc". */
  title: string;
  description: string;
  h1: string;
  lead: string;
  sections: Section[];
  faq?: Faq[];
  references?: string[];
  /** Prioridade no sitemap. */
  priority: number;
}
