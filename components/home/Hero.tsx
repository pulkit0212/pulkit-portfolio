"use client";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { hero, site } from "@/lib/site";
import { HeroVisual } from "@/components/home/HeroVisual";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip border-b border-border bg-background"
    >
      <Container className="relative max-w-none py-12 sm:py-16 lg:py-20 xl:py-24 lg:pr-16 xl:pr-24">
        <div className="relative flex items-center overflow-hidden rounded-lg border border-border/60 bg-[radial-gradient(ellipse_at_70%_45%,color-mix(in_oklab,var(--color-accent)_6%,transparent),transparent_55%)] px-5 py-8 sm:px-8 sm:py-10 lg:pl-10 lg:pr-14 lg:py-10 xl:pl-12 xl:pr-16">
          <div className="flex w-full flex-col gap-10 lg:flex-row lg:items-center lg:gap-8 xl:gap-12">
            {/* Entire text block — centered as one unit against the phone */}
            <div className="min-w-0 w-full max-w-xl lg:max-w-none lg:flex-1">
              <p className="mb-4 font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-accent sm:text-[13px]">
                {hero.eyebrow}
              </p>

              <h1
                id="hero-heading"
                className="max-w-[22ch] font-heading text-[2rem] font-semibold leading-[1.12] tracking-tight text-ink sm:text-[2.35rem] lg:max-w-[24ch] lg:text-[2.65rem] xl:text-[2.85rem]"
              >
                {hero.headline}
              </h1>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:mt-8 sm:text-lg">
                {hero.support}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button
                  href={site.resumePath}
                  variant="primary"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Resume
                </Button>
                <Button
                  href={site.github}
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                  external
                >
                  GitHub
                </Button>
                <Button
                  href={site.linkedin}
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto"
                  external
                >
                  LinkedIn
                </Button>
                <Button
                  href={`mailto:${site.email}`}
                  variant="ghost"
                  size="lg"
                  className="w-full sm:w-auto"
                  external
                >
                  Email
                </Button>
              </div>
            </div>

            <div className="flex w-full shrink-0 items-center justify-center lg:w-auto lg:max-w-[45%] lg:justify-end lg:pr-2 xl:max-w-[48%] xl:pr-4">
              <HeroVisual />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
