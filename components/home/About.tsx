import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-[calc(var(--header-h)+0.75rem)] border-b border-border bg-surface lg:scroll-mt-6"
    >
      <Container wide className="py-12 sm:py-14 lg:py-16">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          <Reveal>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
              About
            </p>
            <h2
              id="about-heading"
              className="mt-3 max-w-[14ch] font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
            >
              Building solid Android — and stronger teams.
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="space-y-4">
              <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                6+ years shipping Android products end to end. B.Tech in Computer
                Science from Amity University (2020). Based in Gurgaon; open to{" "}
                {site.locationPreference}.
              </p>
              <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                As Team Lead at Ginesys One, I own Android delivery for our POS
                platform — architecture, mentoring, and the day-to-day craft of
                shipping code that stays reliable in production.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
