"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const CODE_LINES = [
  "@Composable",
  "fun ProductionApp() {",
  "  val state by viewModel.state",
  "    .collectAsState()",
  "",
  "  when (state) {",
  "    is Ready -> Screen(state)",
  "    is Loading -> Spinner()",
  "  }",
  "}",
] as const;

const FULL_CODE = CODE_LINES.join("\n");

function useTypedCode(reduceMotion: boolean | null) {
  const [shown, setShown] = useState(reduceMotion ? FULL_CODE : "");

  useEffect(() => {
    if (reduceMotion) {
      setShown(FULL_CODE);
      return;
    }

    let i = 0;
    let timeout: number;
    let phase: "typing" | "pause" | "clear" = "typing";

    const tick = () => {
      if (phase === "typing") {
        i += 1;
        setShown(FULL_CODE.slice(0, i));
        if (i >= FULL_CODE.length) {
          phase = "pause";
          timeout = window.setTimeout(tick, 2200);
          return;
        }
        timeout = window.setTimeout(tick, 28);
        return;
      }

      if (phase === "pause") {
        phase = "clear";
        timeout = window.setTimeout(tick, 400);
        return;
      }

      i = 0;
      setShown("");
      phase = "typing";
      timeout = window.setTimeout(tick, 500);
    };

    timeout = window.setTimeout(tick, 400);
    return () => window.clearTimeout(timeout);
  }, [reduceMotion]);

  return shown;
}

function highlightLine(line: string) {
  if (!line) return <span>&nbsp;</span>;

  if (line.startsWith("@")) {
    return <span className="text-accent">{line}</span>;
  }

  if (line.trimStart().startsWith("fun ") || line.trimStart().startsWith("when ")) {
    const keyword = line.includes("fun ") ? "fun" : "when";
    const idx = line.indexOf(keyword);
    return (
      <>
        <span>{line.slice(0, idx)}</span>
        <span className="text-accent">{keyword}</span>
        <span>{line.slice(idx + keyword.length)}</span>
      </>
    );
  }

  if (line.includes("is ")) {
    return (
      <>
        {line.split(/(is )/g).map((part, i) =>
          part === "is " ? (
            <span key={i} className="text-accent">
              {part}
            </span>
          ) : (
            <span key={i}>{part}</span>
          ),
        )}
      </>
    );
  }

  if (line.includes("by ") || line.includes("val ")) {
    return (
      <>
        {line.split(/\b(val|by)\b/g).map((part, i) =>
          part === "val" || part === "by" ? (
            <span key={i} className="text-accent">
              {part}
            </span>
          ) : (
            <span key={i}>{part}</span>
          ),
        )}
      </>
    );
  }

  return <span>{line}</span>;
}

export function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const code = useTypedCode(reduceMotion);
  const lines = code.split("\n");

  return (
    <div
      aria-hidden
      className="relative ml-auto w-full max-w-[400px] sm:max-w-[440px] lg:max-w-[480px] xl:max-w-[520px]"
    >
      {/* Tight accent glow — hugs the device, doesn't inflate empty space */}
      <div className="pointer-events-none absolute inset-[8%] rounded-[2rem] bg-accent/14 blur-2xl" />

      <motion.div
        className="relative"
        animate={
          reduceMotion
            ? undefined
            : { y: [0, -5, 0] }
        }
        transition={
          reduceMotion
            ? undefined
            : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <svg
          viewBox="0 0 280 520"
          className="h-auto w-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Device body */}
          <rect
            x="12"
            y="8"
            width="256"
            height="504"
            rx="36"
            className="fill-surface stroke-border"
            strokeWidth="1.5"
          />
          {/* Bezel inset */}
          <rect
            x="24"
            y="28"
            width="232"
            height="464"
            rx="28"
            className="fill-background stroke-border"
            strokeWidth="1"
          />
          {/* Status bar accents */}
          <rect x="118" y="16" width="44" height="6" rx="3" className="fill-border" />
          {/* Home indicator */}
          <rect x="108" y="478" width="64" height="4" rx="2" className="fill-border" />
          {/* Accent edge highlight */}
          <path
            d="M48 8.5 C40 8.5 28 14 24 28"
            className="stroke-accent"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          <path
            d="M232 511.5 C240 511.5 252 506 256 492"
            className="stroke-accent"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.45"
          />
        </svg>

        {/* Code screen overlay */}
        <div className="absolute inset-[9.5%_10.5%_10.5%_10.5%] overflow-hidden rounded-[1.35rem] bg-background">
          <div className="flex items-center gap-1.5 border-b border-border px-3.5 py-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-border" />
            <span className="h-1.5 w-1.5 rounded-full bg-border" />
            <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
            <span className="ml-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:text-[11px]">
              MainScreen.kt
            </span>
          </div>
          <pre className="h-[calc(100%-2.5rem)] overflow-hidden px-3.5 py-3.5 font-mono text-[12px] leading-[1.6] text-muted sm:text-[13px]">
            {lines.map((line, i) => (
              <div key={i} className="whitespace-pre">
                <span className="mr-2.5 inline-block w-3.5 select-none text-border">
                  {i + 1}
                </span>
                {highlightLine(line)}
                {i === lines.length - 1 && !reduceMotion ? (
                  <motion.span
                    aria-hidden
                    className="ml-0.5 inline-block h-[0.95em] w-[0.45em] translate-y-px bg-accent/80 align-middle"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.9, repeat: Infinity }}
                  />
                ) : null}
              </div>
            ))}
          </pre>
        </div>
      </motion.div>
    </div>
  );
}
