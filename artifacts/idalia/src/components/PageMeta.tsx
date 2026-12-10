import { Helmet } from "react-helmet-async";
import { SITE, absoluteUrl, pageTitle } from "@/content/site";

interface PageMetaProps {
  title: string;
  description: string;
  /** Endereço canônico da página. */
  path: string;
  ogImage?: string;
  noindex?: boolean;
}

export function PageMeta({ title, description, path, ogImage = SITE.ogImage, noindex = false }: PageMetaProps) {
  const fullTitle = pageTitle(title);
  const canonicalUrl = absoluteUrl(path);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex
        ? <meta name="robots" content="noindex, nofollow" />
        : <link rel="canonical" href={canonicalUrl} />}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:locale" content="pt_BR" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
