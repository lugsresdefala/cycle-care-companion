import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ReferenceList } from "@/components/ReferenceList";
import type { Block, PublicPage, Subsection } from "@/content/types";

function BlockView({ block }: { block: Block }) {
  if (block.kind === "p") {
    return <p>{block.text}</p>;
  }

  if (block.kind === "links") {
    return (
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        {block.items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="inline-flex items-center gap-1 font-medium text-accent underline-offset-4 hover:underline"
          >
            {item.label}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        ))}
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="caption-bottom pt-2 text-left text-xs">{block.caption}</caption>
        <thead>
          <tr className="border-b border-border">
            {block.head.map((cell) => (
              <th key={cell} scope="col" className="py-2 pr-4 font-medium text-foreground">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={row[0]} className="border-b border-border/50">
              {row.map((cell) => (
                <td key={cell} className="py-2 pr-4 tabular-nums">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </>
  );
}

function SubsectionView({ subsection }: { subsection: Subsection }) {
  return (
    <div className="space-y-2">
      <h3 className="font-display text-base font-semibold text-foreground">{subsection.heading}</h3>
      <Blocks blocks={subsection.blocks} />
    </div>
  );
}

interface PublicArticleProps {
  page: PublicPage;
  /** Falso quando a página já lista as referências em outro lugar. */
  showReferences?: boolean;
}

/** Texto explicativo, perguntas frequentes e referências de uma página pública. */
export function PublicArticle({ page, showReferences = true }: PublicArticleProps) {
  const references = page.references ?? [];

  return (
    <article className="space-y-10 text-sm leading-relaxed text-muted-foreground">
      {page.sections.map((section) => (
        <section key={section.heading} className="space-y-4">
          <h2 className="font-display text-xl font-semibold leading-snug text-foreground">{section.heading}</h2>
          <Blocks blocks={section.blocks} />
          {section.subsections?.map((subsection) => (
            <SubsectionView key={subsection.heading} subsection={subsection} />
          ))}
        </section>
      ))}

      {page.faq && page.faq.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-foreground">Perguntas frequentes</h2>
          {page.faq.map((faq) => (
            <details key={faq.question} className="glass-card-static group p-4">
              <summary className="cursor-pointer font-medium text-foreground">{faq.question}</summary>
              <div className="space-y-3 pt-3">
                <Blocks blocks={faq.blocks} />
              </div>
            </details>
          ))}
        </section>
      )}

      {showReferences && references.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-foreground">Referências</h2>
          <ReferenceList ids={references} />
        </section>
      )}
    </article>
  );
}
