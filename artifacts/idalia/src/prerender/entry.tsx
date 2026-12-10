import { renderToStaticMarkup } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { CANONICAL_ALIASES, PAGES, getPage } from "@/content/pages";
import { SITE, absoluteUrl, pageTitle } from "@/content/site";
import { StaticPage } from "./StaticPage";

export interface PrerenderedPage {
  /** Rota em que o arquivo será servido. */
  path: string;
  canonical: string;
  title: string;
  description: string;
  body: string;
}

function render(path: string): PrerenderedPage {
  const page = getPage(path);
  return {
    path,
    canonical: absoluteUrl(page.path),
    title: pageTitle(page.title),
    description: page.description,
    body: renderToStaticMarkup(
      <StaticRouter location={page.path}>
        <StaticPage page={page} />
      </StaticRouter>,
    ),
  };
}

export const site = SITE;

export const pages: PrerenderedPage[] = [
  ...PAGES.map((page) => page.path),
  ...Object.keys(CANONICAL_ALIASES),
].map(render);

export const sitemap = PAGES.map((page) => ({
  loc: absoluteUrl(page.path),
  priority: page.priority,
}));
