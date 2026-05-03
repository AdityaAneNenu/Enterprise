const BASE_URL = "https://forgestudio.io";

export function makeBreadcrumb(
  items: { name: string; href: string }[]
): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      ...items.map((it, idx) => ({
        "@type": "ListItem",
        position: idx + 2,
        name: it.name,
        item: `${BASE_URL}${it.href}`,
      })),
    ],
  };
}

export function makeFaqSchema(items: { q: string; a: string }[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function makeBlogPosting(article: {
  title: string;
  excerpt: string;
  slug: string;
  publishedAt: string;
  author: { name: string };
}): object {
  const DEFAULT_IMAGE = `${BASE_URL}/opengraph.jpg`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    url: `${BASE_URL}/blog/${article.slug}`,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      "@type": "Person",
      name: article.author.name,
      worksFor: { "@id": `${BASE_URL}/#organization` },
    },
    publisher: { "@id": `${BASE_URL}/#organization` },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE_URL}/blog/${article.slug}` },
    image: DEFAULT_IMAGE,
  };
}

export function makeServiceSchema(
  services: { name: string; description: string }[]
): object {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Services offered by Forge Studio",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.name,
        description: s.description,
        provider: { "@id": `${BASE_URL}/#organization` },
        areaServed: "Worldwide",
        serviceType: s.name,
      },
    })),
  };
}
