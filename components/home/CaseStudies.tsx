"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { caseStudies, type CaseStudy } from "@/lib/case-studies";

function TodoNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-md border border-dashed border-border bg-background px-3 py-2 font-mono text-[11px] leading-relaxed text-muted">
      TODO: {children}
    </p>
  );
}

function PlayStoreIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M3.6 2.7c-.3.2-.5.6-.5 1.1v16.4c0 .5.2.9.5 1.1l.1.1 9.1-9.1v-.2L3.7 2.7l-.1 0zm11.2 6.4-2.1 2.1 2.1 2.1 5.2-3c.5-.3.8-.6.8-1 0-.4-.3-.7-.8-1l-5.2-.2zm-3.2 3.2L3.9 20.9c.2 0 .4 0 .6-.1l9.5-5.4-2.4-2.4zm2.4-4.8 2.4-2.4L5.1 2.7c-.2-.1-.4-.1-.6-.1l8.5 8.5z" />
    </svg>
  );
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <article className="overflow-hidden border-t border-border">
      <button
        type="button"
        className="grid w-full grid-cols-1 gap-4 py-6 text-left sm:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] sm:gap-8 sm:py-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <div className="min-w-0">
          <h3 className="font-heading text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {study.title}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {study.context}
          </p>
        </div>
        <div className="flex flex-col justify-between gap-4 sm:items-end sm:text-right">
          <ul className="flex flex-wrap gap-2 sm:justify-end">
            {study.stack.map((item) => (
              <li
                key={item}
                className="rounded-sm border border-border bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted"
              >
                {item}
              </li>
            ))}
          </ul>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            {open ? "Collapse −" : "Expand +"}
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="panel"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 border-t border-border pb-8 pt-6 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] sm:gap-8">
              <div className="space-y-5">
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Context
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-ink sm:text-base">
                    {study.context}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Role
                  </h4>
                  <div className="mt-2">
                    {study.role ? (
                      <p className="text-sm leading-relaxed text-ink sm:text-base">
                        {study.role}
                      </p>
                    ) : (
                      <TodoNote>
                        confirm exact ownership (e.g. Senior Android / feature
                        owner)
                      </TodoNote>
                    )}
                  </div>
                </div>
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Key decisions
                  </h4>
                  <div className="mt-2">
                    {study.keyDecisions ? (
                      <ul className="space-y-2">
                        {study.keyDecisions.map((decision) => (
                          <li
                            key={decision}
                            className="text-sm leading-relaxed text-ink sm:text-base"
                          >
                            {decision}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <TodoNote>
                        architecture / tradeoff bullets from Pulkit
                      </TodoNote>
                    )}
                  </div>
                </div>
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Challenge
                  </h4>
                  <div className="mt-2">
                    {study.challenge ? (
                      <p className="text-sm leading-relaxed text-ink sm:text-base">
                        {study.challenge}
                      </p>
                    ) : (
                      <TodoNote>
                        hardest technical problem + solution
                      </TodoNote>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-5 sm:border-l sm:border-border sm:pl-8">
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Stack
                  </h4>
                  <p className="mt-2 font-mono text-sm text-ink">
                    {study.stack.join(" · ")}
                  </p>
                  {study.playStoreUrl ? (
                    <div className="mt-4">
                      <Button
                        href={study.playStoreUrl}
                        variant="secondary"
                        size="sm"
                        external
                        className="h-8 px-3 text-xs"
                      >
                        <PlayStoreIcon />
                        View on Play Store
                      </Button>
                    </div>
                  ) : null}
                </div>
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    Impact
                  </h4>
                  <div className="mt-2">
                    {study.impact ? (
                      <p className="text-sm leading-relaxed text-ink sm:text-base">
                        {study.impact}
                      </p>
                    ) : (
                      <TodoNote>add impact metrics</TodoNote>
                    )}
                  </div>
                </div>
                {study.mediaPaths.length > 0 ? (
                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                      Screenshots
                    </h4>
                    <ul className="-mx-1 mt-2 flex gap-3 overflow-x-auto px-1 pb-2 [scrollbar-width:thin]">
                      {study.mediaPaths.map((src, index) => (
                        <li
                          key={src}
                          className="w-[140px] shrink-0 overflow-hidden rounded-md border border-border bg-surface sm:w-[160px]"
                        >
                          <Image
                            src={src}
                            alt={`${study.title} screenshot ${index + 1}`}
                            width={720}
                            height={1280}
                            className="h-auto w-full"
                            sizes="160px"
                          />
                        </li>
                      ))}
                    </ul>
                    <p className="mt-1 font-mono text-[10px] text-muted">
                      Scroll → {study.mediaPaths.length} screens
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </article>
  );
}

export function CaseStudies() {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      className="scroll-mt-[calc(var(--header-h)+0.75rem)] border-b border-border bg-background lg:scroll-mt-6"
    >
      <Container wide className="py-12 sm:py-14 lg:py-16">
        <Reveal>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
            Case studies
          </p>
          <h2
            id="case-studies-heading"
            className="mt-3 max-w-[14ch] font-heading text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Featured Android work
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Context, ownership, key decisions, and the hardest technical
            problem on each — no invented metrics, only what was actually
            built.
          </p>
        </Reveal>

        <div className="mt-10 border-b border-border">
          {caseStudies.map((study, index) => (
            <Reveal key={study.id} delay={index * 0.03}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
