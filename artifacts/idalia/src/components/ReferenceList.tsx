import { CITATIONS, pubmedUrl } from "@/content/references";

/** Referências com link para o PubMed. */
export function ReferenceList({ ids }: { ids: string[] }) {
  return (
    <ul className="space-y-1">
      {ids.map((id) => {
        const citation = CITATIONS[id];
        return (
          <li key={id}>
            <a
              href={pubmedUrl(citation.pmid)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start justify-between gap-3 rounded-lg px-3 py-2 text-xs text-muted-foreground transition-colors hover:bg-primary/5 hover:text-foreground"
            >
              <span className="min-w-0 leading-relaxed">{citation.text}</span>
              <span className="badge-primary shrink-0 text-[10px]">{citation.tag}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
