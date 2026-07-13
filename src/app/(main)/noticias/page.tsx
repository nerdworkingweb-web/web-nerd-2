import { NewsList } from "@/components/news/NewsList";
import { LinkedInFeed } from "@/components/news/LinkedInFeed";
import { JsonLd } from "@/components/seo/JsonLd";
import { getNews, getLinkedInPosts, getSiteConfig } from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";

export async function generateMetadata() {
  return createPageMetadata({
    title: "Noticias",
    description:
      "Noticias de IA, tecnología, ciberseguridad, cloud, datos y transformación digital para líderes en Latinoamérica.",
    path: "/noticias",
  });
}

export default async function NoticiasPage() {
  const [articles, linkedinPosts, site] = await Promise.all([
    getNews(),
    getLinkedInPosts(),
    getSiteConfig(),
  ]);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Inicio", url: site.url },
          { name: "Noticias", url: `${site.url}/noticias` },
        ])}
      />
      <NewsList articles={articles} linkedinPosts={linkedinPosts} />
    </>
  );
}
