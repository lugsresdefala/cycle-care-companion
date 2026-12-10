import { STRIPE_TIERS } from "@/lib/stripe-config";
import { RESPONSIBLE, SITE, absoluteUrl } from "./site";
import type { PublicPage } from "./types";

const PERSON = {
  "@type": "Person",
  "@id": `${SITE.url}/#responsavel`,
  name: RESPONSIBLE.name,
  jobTitle: "Médico",
  identifier: {
    "@type": "PropertyValue",
    propertyID: "CRM-SP",
    value: RESPONSIBLE.crm,
  },
};

const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: `${SITE.url}/`,
  logo: { "@type": "ImageObject", url: `${SITE.url}/icon-512.png` },
};

const WEBSITE = {
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  url: `${SITE.url}/`,
  name: SITE.name,
  inLanguage: "pt-BR",
  publisher: { "@id": ORGANIZATION["@id"] },
};

const paidPrices = Object.values(STRIPE_TIERS).map((tier) => tier.price_brl);

function applicationOffers(page: PublicPage) {
  if (page.access === "livre") {
    return { "@type": "Offer", price: "0", priceCurrency: "BRL" };
  }
  if (page.kind === "home") {
    return {
      "@type": "AggregateOffer",
      lowPrice: "0",
      highPrice: Math.max(...paidPrices).toFixed(2),
      priceCurrency: "BRL",
      offerCount: paidPrices.length + 1,
      url: absoluteUrl("/pricing"),
    };
  }
  return undefined;
}

/** Dados estruturados de uma página pública. */
export function structuredData(page: PublicPage): Record<string, unknown> {
  const url = absoluteUrl(page.path);
  const webPage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.h1,
    description: page.description,
    inLanguage: "pt-BR",
    isPartOf: { "@id": WEBSITE["@id"] },
  };

  const graph: Record<string, unknown>[] = [WEBSITE, ORGANIZATION];

  if (page.kind === "info") {
    graph.push(webPage);
  } else {
    const application = {
      "@type": "WebApplication",
      "@id": `${url}#aplicativo`,
      name: page.kind === "home" ? SITE.name : page.h1,
      url,
      description: page.description,
      applicationCategory: "MedicalApplication",
      operatingSystem: "Web",
      inLanguage: "pt-BR",
      audience: { "@type": "MedicalAudience", audienceType: "Clinician" },
      creator: { "@id": PERSON["@id"] },
      publisher: { "@id": ORGANIZATION["@id"] },
      offers: applicationOffers(page),
    };
    graph.push(PERSON, { ...webPage, mainEntity: { "@id": application["@id"] } }, application);
  }

  if (page.path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE.name, item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: page.h1, item: url },
      ],
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
