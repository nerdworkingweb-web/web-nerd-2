import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { UpcomingEpisodes } from "@/components/home/PodcastPreview";
import { PodcastInviteCTA } from "@/components/podcast/PodcastInviteCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getSiteConfig,
  getPublishedEpisodes,
  getUpcomingEpisodes,
} from "@/lib/content";
import { createPageMetadata } from "@/lib/seo";
import { breadcrumbSchema, podcastEpisodeSchema } from "@/lib/schema";

export async function generateMetadata() {
  return createPageMetadata({
    title: "Podcast",
    description:
      "Conversaciones con CIOs, CTOs y líderes de tecnología en Latinoamérica. Episodios, invitados y próximos capítulos.",
    path: "/podcast",
  });
}

export default async function PodcastPage() {
  const [site, published, upcoming] = await Promise.all([
    getSiteConfig(),
    getPublishedEpisodes(),
    getUpcomingEpisodes(),
  ]);

  const guests = [
    ...new Set(published.map((e) => e.guest).filter((g) => g !== "Por confirmar")),
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Inicio", url: site.url },
            { name: "Podcast", url: `${site.url}/podcast` },
          ]),
          ...published.slice(0, 5).map((ep) => podcastEpisodeSchema(ep, site)),
        ]}
      />

      <Container as="section" className="py-16 md:py-24">
        <AnimatedSection>
          <SectionHeading
            label="Podcast"
            title="Conversaciones con líderes de tecnología"
            description="Entrevistas profundas con ejecutivos que están transformando empresas en Latinoamérica."
          />
        </AnimatedSection>

        {upcoming.length > 0 && (
          <AnimatedSection delay={100}>
            <h3 className="text-sm font-medium text-[var(--foreground)] mb-4">
              Próximos capítulos
            </h3>
            <UpcomingEpisodes episodes={upcoming} />
          </AnimatedSection>
        )}

        <div className="mt-16">
          <AnimatedSection delay={200}>
            <h3 className="text-sm font-medium text-[var(--foreground)] mb-8">
              Episodios
            </h3>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {published.map((episode, i) => (
              <AnimatedSection key={episode.id} delay={i * 80}>
                <article className="group">
                  {episode.youtubeId && (
                    <div className="aspect-video bg-[var(--surface)] rounded-xl overflow-hidden mb-4">
                      <iframe
                        src={`https://www.youtube.com/embed/${episode.youtubeId}`}
                        title={episode.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <h4 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                    {episode.title}
                  </h4>
                  <p className="text-sm text-[var(--muted)] mb-3 leading-relaxed">
                    {episode.description}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-[var(--muted)]">
                    <span>{episode.guest}</span>
                    {episode.guestRole && (
                      <>
                        <span>·</span>
                        <span>{episode.guestRole}</span>
                      </>
                    )}
                    {episode.duration && (
                      <>
                        <span>·</span>
                        <span>{episode.duration}</span>
                      </>
                    )}
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {guests.length > 0 && (
          <div className="mt-20">
            <AnimatedSection>
              <h3 className="text-sm font-medium text-[var(--foreground)] mb-6">
                Invitados
              </h3>
            </AnimatedSection>
            <div className="flex flex-wrap gap-3">
              {guests.map((guest) => (
                <Badge key={guest}>{guest}</Badge>
              ))}
            </div>
          </div>
        )}

        <PodcastInviteCTA />
      </Container>
    </>
  );
}
