import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

export const MONOGRAM = ["x...x..x..x", "xx..x..x.x.", "x.x.x..xx..", "x..xx..x.x.", "x...x..x..x"];

export const HEART = [
  "..xx.....xx..",
  ".x..x...x..x.",
  "x....x.x....x",
  "x.....x.....x",
  "x...........x",
  ".x.........x.",
  "..x.......x..",
  "...x.....x...",
  "....x...x....",
  ".....x.x.....",
  "......x......",
];

/** A cross-stitch motif: every "x" in the pattern becomes one stitch. Decorative. */
export function Stitch({ rows, size = 9, className }: { rows: string[]; size?: number; className?: string }) {
  return (
    <span aria-hidden className={cn("stitch", className)} style={{ "--s": `${size}px` } as CSSProperties}>
      {rows.map((row, i) => (
        <span key={i} className="block">
          {row.replace(/x/g, "×").replace(/\./g, " ")}
        </span>
      ))}
    </span>
  );
}
