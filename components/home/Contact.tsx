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
      <Container wide className="py-14 sm:py-20 lg:py-24">
        <Reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-3 max-w-[10ch] font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Reach out directly.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            Email, phone, LinkedIn, or GitHub — no contact form.
          </p>
        </Reveal>

        <ul className="mt-12 grid max-w-3xl gap-0 border-t border-border sm:grid-cols-2">
          {items.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.03}>
              <li className="min-w-0 border-b border-border sm:odd:border-r">
                <a
                  href={item.href}
                  className="group block p-5 transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/40 sm:p-6"
                  {...(item.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {item.label}
                  </p>
                  <p className="mt-2 break-all font-heading text-base font-semibold text-ink group-hover:text-accent sm:text-lg">
                    {item.value}
                  </p>
                </a>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
