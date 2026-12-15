import { Link } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties } from "react";

import { projects } from "@/lib/projects";

import { Grabbable } from "./grabbable";
import { HEART, Stitch } from "./stitch";

const LINES = ["Naomi", "Krenitsyn"];

const vars = (v: Record<string, string | number>) => v as CSSProperties;

export function NameHero() {
  const [resetSignal, setResetSignal] = useState(0);
  const [moved, setMoved] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const grab = () => setMoved(true);
  const tidy = () => {
    setResetSignal((n) => n + 1);
    setMoved(false);
  };

  let index = 0;

  return (
    <section className="relative flex min-h-svh flex-col justify-center px-5 pb-16 pt-28 sm:px-10">
      <div className="relative mx-auto w-full max-w-7xl">
        <p className="caption flex justify-between gap-4 text-muted-foreground">
          <span>(Portfolio)</span>
          <span className="hidden sm:inline">Product designer</span>
          <span>Vol. 2026</span>
        </p>

        <h1
          aria-label={LINES.join(" ")}
          data-ready={ready}
          className="font-display relative mt-8 select-none text-[clamp(3.5rem,17vw,15.5rem)] font-light italic leading-[0.88] tracking-[-0.01em] sm:mt-10"
        >
          {LINES.map((line, l) => (
            <span
              key={line}
              aria-hidden
              className={l === 0 ? "block whitespace-nowrap" : "block whitespace-nowrap pl-[10%]"}
            >
              {[...line].map((char) => {
                const i = index++;
                return (
                  <Grabbable key={i} resetSignal={resetSignal} onGrab={grab}>
                    <span className="ink-in" style={vars({ "--i": i })}>
                      <span data-testid={`letter-${i}`} className="ink-letter">
                        {char}
                      </span>
                    </span>
                  </Grabbable>
                );
              })}
            </span>
          ))}
          <svg
            aria-hidden
            viewBox="0 0 600 70"
            preserveAspectRatio="none"
            className="flourish pointer-events-none absolute -bottom-[0.2em] left-[26%] h-[0.3em] w-[62%] overflow-visible text-mauve"
            fill="none"
            stroke="currentColor"
          >
            <path
              pathLength={1}
              strokeWidth="1.1"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              d="M4 34C110 10 250 58 372 30S528 0 556 24c16 16-8 34-24 22-18-16 22-32 64-22"
            />
          </svg>
        </h1>

        {/* Loose bits lying on the page */}
        <Grabbable
          resetSignal={resetSignal}
          onGrab={grab}
          className="absolute right-0 top-8 mix-blend-multiply sm:right-[6%] sm:top-6"
        >
          <span className="ink-in" style={vars({ "--i": 16, "--tilt": "4deg" })}>
            <span className="vellum flex h-40 w-28 flex-col items-center justify-between p-3 sm:h-88 sm:w-64 sm:p-6">
              <span className="caption self-start text-mauve">Fig. 1</span>
              <Stitch rows={HEART} size={7} className="sm:hidden" />
              <Stitch rows={HEART} size={13} className="hidden sm:inline-block" />
              <span className="caption self-end text-mauve">N.K.</span>
            </span>
          </span>
        </Grabbable>

        <Grabbable
          resetSignal={resetSignal}
          onGrab={grab}
          className="absolute right-0 top-80 hidden lg:inline-block"
        >
          <span className="ink-in" style={vars({ "--i": 19, "--tilt": "-3deg" })}>
            <span className="grid-paper relative block w-52 px-4 pb-4 pt-5">
              <span className="tape" />
              <span className="caption block border-b border-foreground/40 pb-1 text-muted-foreground">
                · Memo
              </span>
              <span className="caption block border-b border-foreground/40 py-1">Making things</span>
              <span className="caption block border-b border-foreground/40 py-1">you can hold&hellip;</span>
            </span>
          </span>
        </Grabbable>

        <Grabbable
          resetSignal={resetSignal}
          onGrab={grab}
          className="absolute left-[46%] top-[6%] hidden md:inline-block"
        >
          <span className="ink-in" style={vars({ "--i": 22, "--tilt": "-8deg" })}>
            <svg
              aria-hidden
              viewBox="0 0 100 120"
              className="h-28 w-24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M52 116C48 84 58 56 50 8" />
              <path d="M51 92C34 90 24 78 24 66c14 2 25 12 27 26ZM53 72c17-4 26-17 24-29-14 4-23 15-24 29ZM52 50C38 46 31 35 33 24c12 4 19 14 19 26ZM51 30c11-4 16-13 14-22-9 4-14 12-14 22Z" />
            </svg>
          </span>
        </Grabbable>

        <div className="mt-16 grid gap-12 sm:mt-20 md:grid-cols-[1.1fr_1fr] md:gap-20">
          <div>
            <p className="max-w-lg text-2xl leading-snug sm:text-[1.7rem]">
              I design software that feels considered in the hand &mdash; quiet surfaces, clear
              thinking, and one small surprise.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a href="#work" className="ink-button">
                See the projects <span aria-hidden>↓</span>
              </a>
              {moved ? (
                <button type="button" onClick={tidy} className="ink-link">
                  Tidy up
                </button>
              ) : (
                <span className="caption text-muted-foreground">(psst &mdash; grab a letter)</span>
              )}
            </div>
          </div>

          <ol className="self-end border-t border-foreground/40">
            {projects.map((project, i) => (
              <li key={project.slug} className="border-b border-foreground/40">
                <Link
                  to="/work/$slug"
                  params={{ slug: project.slug }}
                  className="caption grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-2 py-2.5 transition-colors hover:text-mauve"
                >
                  <span className="text-muted-foreground">({i + 1})</span>
                  <span className="truncate">{project.title}</span>
                  <span className="text-muted-foreground">{project.year}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
