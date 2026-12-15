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
    <section className="relative flex h-svh min-h-[34rem] flex-col px-5 pb-6 pt-28 sm:px-10 sm:pb-8">
      <div className="flex flex-1 items-center justify-center">
        <h1
          aria-label={LINES.join(" ")}
          data-ready={ready}
          className="font-display select-none text-center text-[clamp(3.1rem,15.5vw,15rem)] leading-[0.98]"
        >
          {LINES.map((line, l) => (
            <span key={line} aria-hidden className={l === 0 ? "block whitespace-nowrap" : "block whitespace-nowrap italic"}>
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

      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
        <p className="max-w-xs text-base leading-snug sm:max-w-sm sm:text-lg">
          Product designer making quiet, considered software you want to pick up and hold.
        </p>
        {moved ? (
          <button type="button" onClick={tidy} className="ink-link">
            Tidy up
          </button>
        ) : (
          <span className="caption text-muted-foreground">Grab a letter</span>
        )}
      </div>
    </section>
  );
}
