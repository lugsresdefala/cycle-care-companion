/**
 * Etapa posterior ao build: gera um HTML por rota pública, com título, descrição,
 * canonical e o texto da página já no corpo. Sem isso, quem não executa JavaScript
 * (rastreadores de busca e de assistentes de IA) recebe uma página vazia.
 *
 * O conteúdo vem de src/content, o mesmo que o aplicativo exibe.
 *
 * Cada rota vira um arquivo plano (dist/public/gestational.html). As regras que
 * ligam a rota ao arquivo ficam em .replit-artifact/artifact.toml; este script
 * interrompe o build se faltar alguma.
 */

import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
import { build } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist/public");

// Dentro do projeto, para que as dependências sejam encontradas em node_modules.
const tempDir = mkdtempSync(join(root, "dist/prerender-"));

async function loadPages() {
  await build({
    configFile: false,
    root,
    logLevel: "warn",
    plugins: [react()],
    resolve: { alias: { "@": join(root, "src") } },
    build: {
      ssr: join(root, "src/prerender/entry.tsx"),
      outDir: tempDir,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: "entry.mjs" } },
    },
  });
  return import(pathToFileURL(join(tempDir, "entry.mjs")).href);
}

const escapeAttr = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const fileFor = (path) => (path === "/" ? "index.html" : `${path.slice(1)}.html`);

function headTags(page, site) {
  const meta = [
    ["name", "description", page.description],
    ["property", "og:title", page.title],
    ["property", "og:description", page.description],
    ["property", "og:url", page.canonical],
    ["property", "og:type", "website"],
    ["property", "og:image", site.ogImage],
    ["property", "og:site_name", site.name],
    ["property", "og:locale", "pt_BR"],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", page.title],
    ["name", "twitter:description", page.description],
    ["name", "twitter:image", site.ogImage],
  ].map(([attr, key, value]) => `<meta ${attr}="${key}" content="${escapeAttr(value)}" data-prerendered />`);

  return [...meta, `<link rel="canonical" href="${escapeAttr(page.canonical)}" data-prerendered />`];
}

// O HTML da página inicial também responde pelas rotas internas (painel, login).
// Nelas, o texto da inicial fica oculto até o aplicativo carregar.
const HIDE_HOME_ON_APP_ROUTES = `<script>if(location.pathname!=="/")document.documentElement.classList.add("rota-interna")</script>
    <style>.rota-interna #prerender{display:none}</style>`;

/** Substitui um trecho que precisa existir uma única vez no HTML. */
function replaceOnce(html, search, replacement) {
  const parts = html.split(search);
  if (parts.length !== 2) {
    throw new Error(`Esperava um único "${search}" no index.html; encontrei ${parts.length - 1}.`);
  }
  return parts.join(replacement);
}

function renderHtml(template, page, site) {
  const extra = page.path === "/" ? [HIDE_HOME_ON_APP_ROUTES] : [];
  let html = template.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeAttr(page.title)}</title>`);
  html = replaceOnce(html, "</head>", `  ${[...headTags(page, site), ...extra].join("\n    ")}\n  </head>`);
  return replaceOnce(html, '<div id="root"></div>', `<div id="root">${page.body}</div>`);
}

function sitemapXml(entries) {
  const urls = entries.map(
    ({ loc, priority }) => `  <url>\n    <loc>${loc}</loc>\n    <priority>${priority.toFixed(1)}</priority>\n  </url>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

/** Toda rota pública precisa de regra própria, antes da regra geral "/*". */
function assertRewrites(pages) {
  const toml = readFileSync(join(root, ".replit-artifact/artifact.toml"), "utf8");
  const rules = [...toml.matchAll(/from\s*=\s*"([^"]+)"\s*\n\s*to\s*=\s*"([^"]+)"/g)].map(([, from, to]) => ({ from, to }));
  const catchAll = rules.findIndex((rule) => rule.from === "/*");
  const missing = pages
    .filter((page) => page.path !== "/")
    .flatMap((page) => [page.path, `${page.path}/`].map((from) => ({ from, to: `/${fileFor(page.path)}` })))
    .filter(({ from, to }) => {
      const index = rules.findIndex((rule) => rule.from === from && rule.to === to);
      return index === -1 || (catchAll !== -1 && index > catchAll);
    });
  if (missing.length > 0) {
    const list = missing.map(({ from, to }) => `  ${from} -> ${to}`).join("\n");
    throw new Error(`Faltam regras em .replit-artifact/artifact.toml, antes de "/*":\n${list}`);
  }
}

try {
  const { pages, site, sitemap } = await loadPages();
  assertRewrites(pages);

  const template = readFileSync(join(distDir, "index.html"), "utf8");
  for (const page of pages) {
    const file = fileFor(page.path);
    writeFileSync(join(distDir, file), renderHtml(template, page, site));
    console.log(`  ${page.path} -> ${file}`);
  }
  writeFileSync(join(distDir, "sitemap.xml"), sitemapXml(sitemap));
  console.log(`\nPré-renderização concluída: ${pages.length} rotas, ${sitemap.length} no sitemap.`);
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
