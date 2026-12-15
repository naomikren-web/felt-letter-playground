import { useEffect, useState, type CSSProperties } from "react";

import { Grabbable } from "./grabbable";

const COLORS = ["tomato", "mustard", "periwinkle", "sage", "bubblegum"] as const;
const TILTS = [-5, 3, -2, 6, -4, 4, -6, 2, 5, -3, 4, -5, 3, -2];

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
    <section className="relative flex min-h-svh flex-col items-center justify-center px-4 pb-16 pt-28">
      <p className="font-hand -rotate-6 self-center text-3xl text-muted-foreground sm:-translate-x-48 sm:text-4xl">
        oh hi, I&rsquo;m
      </p>

      <h1
        aria-label={LINES.join(" ")}
        data-ready={ready}
        className="font-display mt-2 select-none text-center text-[clamp(3.4rem,15vw,13.5rem)] font-black leading-[0.95]"
      >
        {LINES.map((line) => (
          <span key={line} aria-hidden className="block whitespace-nowrap">
            {[...line].map((char) => {
              const i = index++;
              const color = COLORS[i % COLORS.length] ?? "tomato";
              return (
                <Grabbable key={i} resetSignal={resetSignal} onGrab={grab}>
                  <span
                    className="drop-in"
                    style={vars({ "--i": i, "--tilt": `${TILTS[i % TILTS.length] ?? 0}deg` })}
                  >
                    <span
                      data-testid={`letter-${i}`}
                      className="cutout"
                      style={vars({ "--c": `var(--${color})` })}
                    >
                      {char}
                    </span>
                  </span>
                </Grabbable>
              );
            })}
          </span>
        ))}
      </h1>

      {/* Loose bits lying around the desk */}
      <Grabbable
        resetSignal={resetSignal}
        onGrab={grab}
        className="absolute left-[6%] top-[22%] hidden sm:inline-block"
      >
        <span className="drop-in" style={vars({ "--i": 15, "--tilt": "-12deg" })}>
          <svg viewBox="0 0 100 100" className="sticker size-24 text-mustard" aria-hidden>
            <path
              fill="currentColor"
              d="M50 4c5 16 10 24 20 28s20 3 26 6c-10 9-16 16-17 27s3 20 1 29c-12-7-20-10-30-10s-18 4-30 10c-2-9 2-18 1-29S14 47 4 38c6-3 16-2 26-6S45 20 50 4Z"
            />
          </svg>
        </span>
      </Grabbable>
      <Grabbable
        resetSignal={resetSignal}
        onGrab={grab}
        className="absolute right-[7%] top-[18%] hidden sm:inline-block"
      >
        <span className="drop-in" style={vars({ "--i": 17, "--tilt": "10deg" })}>
          <svg viewBox="0 0 100 100" className="sticker size-28 text-bubblegum" aria-hidden>
            <circle cx="50" cy="50" r="46" fill="currentColor" />
            <g className="text-foreground" stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none">
              <path d="M36 40v8M64 40v8" />
              <path d="M32 60c8 12 28 12 36 0" />
            </g>
          </svg>
        </span>
      </Grabbable>
      <Grabbable
        resetSignal={resetSignal}
        onGrab={grab}
        className="absolute bottom-[14%] right-[12%] hidden md:inline-block"
      >
        <span className="drop-in" style={vars({ "--i": 19, "--tilt": "-8deg" })}>
          <span className="paper font-hand block bg-accent px-5 py-3 text-2xl text-accent-foreground">
            product designer ✿
          </span>
        </span>
      </Grabbable>

      <p className="mt-10 max-w-xl text-center text-lg text-foreground/80 sm:text-xl">
        I design software that feels like something you&rsquo;d want to pick up and hold &mdash;
        soft edges, clear thinking, a bit of mischief.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <a href="#work" className="press-button bg-primary text-primary-foreground">
          See the projects <span aria-hidden>↓</span>
        </a>
        {moved ? (
          <button type="button" onClick={tidy} className="press-button bg-card text-card-foreground">
            Tidy up
          </button>
        ) : (
          <span className="font-hand text-2xl text-muted-foreground">
            psst &mdash; grab a letter
          </span>
        )}
      </div>
    </section>
  );
}
