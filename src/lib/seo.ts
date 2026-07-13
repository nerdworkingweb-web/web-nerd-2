import type { Metadata } from "next";
import { getSiteConfig } from "./content";

const DEFAULT_OG_IMAGE = "/og-default.png";

export async function createPageMetadata({
  title,
  description,
  path = "",
  image,
  type = "website",
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
}): Promise<Metadata> {
  const site = await getSiteConfig();
  const url = `${site.url}${path}`;
  const ogImage = image ?? `${site.url}${DEFAULT_OG_IMAGE}`;

  return {
    title,
    description,
    metadataBase: new URL(site.url),
    alternates: {
      canonical: url,
      languages: {
        es: url,
        "x-default": url,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "es_LA",
      type,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
