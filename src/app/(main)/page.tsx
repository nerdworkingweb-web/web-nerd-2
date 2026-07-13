import { VideoHero } from "@/components/home/VideoHero";
import { Hero } from "@/components/home/Hero";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { LatestNews } from "@/components/home/LatestNews";
import { PodcastPreview } from "@/components/home/PodcastPreview";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { CTASection } from "@/components/home/CTASection";
import {
  getSiteConfig,
  getFeaturedNews,
  getPodcastEpisodes,
  getServices,
} from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const site = await getSiteConfig();
  return createPageMetadata({
    title: `${site.name} — Medio B2B de Tecnología en Latinoamérica`,
    description: site.description,
    path: "/",
  });
}

export default async function HomePage() {
  const [site, news, episodes, services] = await Promise.all([
    getSiteConfig(),
    getFeaturedNews(3),
    getPodcastEpisodes(),
    getServices(),
  ]);

  return (
    <>
      <VideoHero />
      <Hero tagline={site.tagline} />
      <FeaturesSection />
      <LatestNews articles={news} />
      <PodcastPreview episodes={episodes} />
      <ServicesPreview services={services} />
      <CTASection />
    </>
  );
}
