import type { NewsArticle, PodcastEpisode, Service, SiteConfig } from "./types";

export function organizationSchema(site: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: site.description,
    email: site.email,
    sameAs: [site.linkedin, site.youtube].filter(Boolean),
    founder: {
      "@type": "Person",
      name: site.founder.name,
      jobTitle: site.founder.role,
    },
  };
}

export function websiteSchema(site: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: "es",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}/noticias?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function articleSchema(article: NewsArticle, site: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${site.url}/noticias/${article.slug}`,
    },
    ...(article.image && { image: article.image }),
  };
}

export function serviceSchema(service: Service, site: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    provider: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
    url: `${site.url}/servicios/${service.slug}`,
  };
}

export function podcastEpisodeSchema(episode: PodcastEpisode, site: SiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "PodcastEpisode",
    name: episode.title,
    description: episode.description,
    datePublished: episode.publishedAt,
    partOfSeries: {
      "@type": "PodcastSeries",
      name: `${site.name} Podcast`,
      url: `${site.url}/podcast`,
    },
    ...(episode.youtubeId && {
      associatedMedia: {
        "@type": "VideoObject",
        name: episode.title,
        embedUrl: `https://www.youtube.com/embed/${episode.youtubeId}`,
      },
    }),
  };
}

export function breadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
