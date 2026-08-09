import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { otherProjects } from "@/lib/other-projects";

export function OtherProjects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-[calc(var(--header-h)+0.75rem)] border-b border-border bg-surface lg:scroll-mt-6"
    >
      <Container wide className="py-12 sm:py-14 lg:py-16">
        <Reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            Other projects
          </p>
          <h2
            id="projects-heading"
            className="mt-3 max-w-[16ch] font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            More apps shipped
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted">
            Shorter builds that still show real product work — maps, media,
            payments, and store features in production apps.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5">
          {otherProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.04}>
              <li className="h-full">
                <article className="flex h-full flex-col rounded-md border border-border bg-background p-5 transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-accent/50 sm:p-6">
                  <h3 className="font-heading text-xl font-semibold tracking-tight text-ink">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    {project.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded-sm border border-border bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  {project.links.length > 0 ? (
                    <div className="mt-4 flex flex-wrap gap-3">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline font-mono text-sm text-accent"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </article>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
