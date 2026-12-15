import { cn } from "@/lib/utils";

/** The logo: a blind-embossed seal, like a stamp pressed into the paper. */
export function Seal({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={cn("seal", className)}>
      <defs>
        <path id="seal-ring" d="M60 60m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
      </defs>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="60" cy="60" r="27" fill="none" stroke="currentColor" strokeWidth="2" />
      <text fontSize="12.5" fill="currentColor" className="font-display">
        <textPath href="#seal-ring" startOffset="0" textLength="224" lengthAdjust="spacing">
          NAOMI KRENITSYN ·
        </textPath>
      </text>
      <text
        x="60"
        y="70"
        textAnchor="middle"
        fontSize="31"
        fontStyle="italic"
        fill="currentColor"
        className="font-display"
      >
        nk
      </text>
    </svg>
  );
}
