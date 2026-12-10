export const SITE = {
  name: "IDALIA Calc",
  url: "https://idcalc.com",
  ogImage: "https://idcalc.com/og-image.png",
} as const;

export const RESPONSIBLE = {
  name: "Tiago José de Oliveira Gomes",
  credential: "Médico, CRM-SP 164.375",
  crm: "164375",
} as const;

export const pageTitle = (title: string) => `${title} | ${SITE.name}`;

export const absoluteUrl = (path: string) => `${SITE.url}${path}`;
