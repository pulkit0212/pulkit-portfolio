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
      <Container wide className="py-14 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
              About
            </p>
            <h2
              id="about-heading"
              className="mt-3 max-w-[12ch] font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl"
            >
              Scalable Android, and raising the bar with the team.
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="space-y-4 lg:pt-10">
              <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                5+ years building Android products end to end. B.Tech in Computer
                Science from Amity University (2020). Based in Gurgaon; open to{" "}
                {site.locationPreference}.
              </p>
              <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Promoted to Team Lead within 3 months at my current role. I care
                about scalable architecture and mentoring — clear ownership,
                solid reviews, and shipping work that holds up in production.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
