import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { experience } from "@/lib/experience";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-[calc(var(--header-h)+0.75rem)] border-b border-border bg-surface lg:scroll-mt-6"
    >
      <Container className="py-16 sm:py-20 lg:py-24">
        <Reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            Experience
          </p>
          <h2
            id="experience-heading"
            className="mt-3 max-w-[12ch] font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Ownership over time
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            Roles and delivery focus — from prototypes to Team Lead on a retail
            POS product line.
          </p>
        </Reveal>

        <ol className="relative mt-12 space-y-0 border-l border-border">
          {experience.map((role, index) => (
            <Reveal key={role.id} delay={index * 0.04}>
              <li className="relative pl-6 sm:pl-8">
                <span
                  aria-hidden
                  className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-accent bg-surface"
                />
                <article className="min-w-0 pb-12 last:pb-0">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-x-6">
                    <h3 className="min-w-0 font-heading text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                      <span className="block sm:inline">{role.title}</span>
                      <span className="mt-1 block font-mono text-sm font-normal uppercase tracking-[0.08em] text-muted sm:mt-0 sm:ml-2 sm:inline">
                        {role.company}
                      </span>
                    </h3>
                    <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                      {role.period}
                    </p>
                  </div>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {role.location}
                  </p>
                  <ul className="mt-4 max-w-xl space-y-2.5">
                    {role.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-sm leading-relaxed text-muted sm:text-base"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden
                        />
                        <span className="min-w-0 break-words">{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
