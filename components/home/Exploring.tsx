import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { exploring } from "@/lib/exploring";

export function Exploring() {
  return (
    <section
      id="exploring"
      aria-labelledby="exploring-heading"
      className="scroll-mt-[calc(var(--header-h)+0.75rem)] border-b border-border bg-background lg:scroll-mt-6"
    >
      <Container wide className="py-10 sm:py-12 lg:py-14">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="min-w-0">
              <h2
                id="exploring-heading"
                className="font-heading text-xl font-semibold tracking-tight text-ink sm:text-2xl"
              >
                {exploring.heading}
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                {exploring.subheading}
              </p>
            </div>
            <ul className="flex flex-wrap gap-2 lg:justify-end">
              {exploring.items.map((item) => (
                <li key={item}>
                  <span className="inline-block rounded-sm border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] text-ink transition-transform duration-150 hover:-translate-y-0.5">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
