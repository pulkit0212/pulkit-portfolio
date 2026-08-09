import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site";

export function Contact() {
  const items = [
    {
      label: "Email",
      href: `mailto:${site.email}`,
      value: site.email,
      external: false,
    },
    {
      label: "Phone",
      href: `tel:${site.phone.replace(/[^\d+]/g, "")}`,
      value: site.phone,
      external: false,
    },
    {
      label: "LinkedIn",
      href: site.linkedin,
      value: "linkedin.com/in/pulkit-sharma-137861126",
      external: true,
    },
    {
      label: "GitHub",
      href: site.github,
      value: "github.com/pulkit0212",
      external: true,
    },
  ] as const;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-[calc(var(--header-h)+0.75rem)] border-b border-border bg-background lg:scroll-mt-6"
    >
      <Container wide className="py-12 sm:py-14 lg:py-16">
        <Reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-3 max-w-[10ch] font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Reach out directly.
          </h2>
          <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
            Email, phone, LinkedIn, or GitHub — no contact form.
          </p>
        </Reveal>

        <Reveal delay={0.04}>
          <ul className="mt-8 grid max-w-3xl grid-cols-1 border border-border sm:grid-cols-2">
            {items.map((item) => (
              <li
                key={item.label}
                className="min-w-0 border-border sm:odd:border-r sm:[&:nth-child(-n+2)]:border-b max-sm:border-b max-sm:last:border-b-0"
              >
                <a
                  href={item.href}
                  className="group flex h-full min-h-[5.75rem] flex-col justify-center px-5 py-5 transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/40 sm:px-6"
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {item.label}
                  </p>
                  <p className="mt-1.5 break-all font-heading text-base font-semibold leading-snug text-ink group-hover:text-accent">
                    {item.value}
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
