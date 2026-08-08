import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { skillGroups } from "@/lib/skills";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-[calc(var(--header-h)+0.75rem)] border-b border-border bg-background lg:scroll-mt-6"
    >
      <Container wide className="py-16 sm:py-20 lg:py-24">
        <Reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            Skills
          </p>
          <h2
            id="skills-heading"
            className="mt-3 max-w-[14ch] font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Grouped by how they’re used
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
            Android remains the center of gravity — not a flat tag cloud.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {skillGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 0.04}>
              <div className="min-w-0 border-t border-border pt-5">
                <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <span className="inline-block rounded-sm border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] text-ink transition-transform duration-150 hover:-translate-y-0.5">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
