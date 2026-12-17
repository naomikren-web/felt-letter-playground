import { useEffect, useState, type CSSProperties } from "react";

import { Grabbable } from "./grabbable";

const LINES = ["Naomi", "Krenitsyn"];

export function NameHero() {
  const [resetSignal, setResetSignal] = useState(0);
  const [moved, setMoved] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const tidy = () => {
    setResetSignal((n) => n + 1);
    setMoved(false);
  };

  let index = 0;

  return (
    <section className="relative flex h-svh min-h-[34rem] flex-col px-5 pb-6 pt-28 short:min-h-0 short:pt-14 short:pb-5 sm:px-10 sm:pb-8">
      <div className="absolute right-5 top-5 z-50 sm:right-10 sm:top-7">
        {moved ? (
          <button type="button" onClick={tidy} className="ink-link -m-3.5 p-3.5">
            Tidy up
          </button>
        ) : (
          <p className="caption text-right text-muted-foreground max-[359px]:max-w-[5rem]">Grab a letter</p>
        )}
      </div>
      <div className="flex flex-1 items-center justify-center">
        <h1
          aria-label={LINES.join(" ")}
          data-ready={ready}
          className="font-script select-none text-center text-[clamp(4.2rem,20vw,19rem)] leading-[1.02] short:text-[length:24svh]"
        >
          {LINES.map((line, l) => (
            <span key={line} aria-hidden className="block whitespace-nowrap">
              {[...line].map((char) => {
                const i = index++;
                return (
                  <span key={i} className="relative inline-block">
                    {/* The dent the letter leaves in the paper when it is lifted away */}
                    <span className="imprint">{char}</span>
                    <Grabbable resetSignal={resetSignal} onGrab={() => setMoved(true)}>
                      <span className="rise" style={{ "--i": i } as CSSProperties}>
                        <span data-testid={`letter-${i}`} className="embossed">
                          {char}
                        </span>
                      </span>
                    </Grabbable>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>
      </div>

      <p className="max-w-xs text-base leading-snug sm:max-w-sm sm:text-lg">
        I design by starting with people, then simplify the problem until it works.
      </p>
    </section>
  );
}
