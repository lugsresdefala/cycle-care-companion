import { describe, expect, it } from "vitest";
import { CANONICAL_ALIASES, PAGES, getPage } from "@/content/pages";
import { CITATIONS } from "@/content/references";
import { pageTitle } from "@/content/site";
import { structuredData } from "@/content/structured-data";

describe("conteúdo das páginas públicas", () => {
  it.each(PAGES.map((page) => [page.path, page] as const))("%s cabe no resultado de busca", (_path, page) => {
    expect(pageTitle(page.title).length).toBeLessThanOrEqual(60);
    expect(page.description.length).toBeLessThanOrEqual(155);
  });

  it("não repete título nem descrição", () => {
    expect(new Set(PAGES.map((page) => page.title)).size).toBe(PAGES.length);
    expect(new Set(PAGES.map((page) => page.description)).size).toBe(PAGES.length);
  });

  it("só cita referências cadastradas", () => {
    for (const page of PAGES) {
      for (const id of page.references ?? []) expect(CITATIONS[id], `${page.path}: ${id}`).toBeDefined();
    }
  });

  it("só aponta para páginas públicas", () => {
    const paths = PAGES.map((page) => page.path);
    const blocks = PAGES.flatMap((page) =>
      page.sections.flatMap((section) => [section, ...(section.subsections ?? [])]).flatMap((part) => part.blocks),
    );
    for (const block of blocks) {
      if (block.kind === "links") for (const link of block.items) expect(paths).toContain(link.to);
    }
  });

  it("resolve as rotas que compartilham conteúdo", () => {
    for (const [alias, canonical] of Object.entries(CANONICAL_ALIASES)) {
      expect(getPage(alias).path).toBe(canonical);
    }
  });

  it("gera dados estruturados serializáveis", () => {
    for (const page of PAGES) expect(() => JSON.stringify(structuredData(page))).not.toThrow();
  });
});
