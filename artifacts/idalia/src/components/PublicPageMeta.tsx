import JsonLd from "@/components/JsonLd";
import { PageMeta } from "@/components/PageMeta";
import { structuredData } from "@/content/structured-data";
import type { PublicPage } from "@/content/types";

/** Título, descrição, canonical e dados estruturados de uma página pública. */
export function PublicPageMeta({ page }: { page: PublicPage }) {
  return (
    <>
      <PageMeta title={page.title} description={page.description} path={page.path} />
      <JsonLd data={structuredData(page)} />
    </>
  );
}
