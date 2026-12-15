import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type GrabbableProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Changing this number sends the piece back to where it started. */
  resetSignal: number;
  onGrab?: () => void;
};

type DragState = { startX: number; startY: number; fromX: number; fromY: number; lastX: number };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** A piece the visitor can pick up, swing around and drop anywhere. */
export function Grabbable({ children, className, style, resetSignal, onGrab }: GrabbableProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const pos = useRef({ x: 0, y: 0, r: 0 });
  const drag = useRef<DragState | null>(null);

  const apply = () => {
    const el = ref.current;
    if (!el) return;
    const { x, y, r } = pos.current;
    el.style.translate = `${x}px ${y}px`;
    el.style.rotate = `${r}deg`;
  };

  useEffect(() => {
    pos.current = { x: 0, y: 0, r: 0 };
    apply();
  }, [resetSignal]);

  const onPointerDown = (e: PointerEvent<HTMLSpanElement>) => {
    const el = ref.current;
    if (!el) return;
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    el.dataset["grabbed"] = "true";
    drag.current = {
      startX: e.clientX,
      startY: e.clientY,
      fromX: pos.current.x,
      fromY: pos.current.y,
      lastX: e.clientX,
    };
    onGrab?.();
  };

  const onPointerMove = (e: PointerEvent<HTMLSpanElement>) => {
    const d = drag.current;
    if (!d) return;
    const swing = clamp((e.clientX - d.lastX) * 1.6, -22, 22);
    d.lastX = e.clientX;
    pos.current = {
      x: d.fromX + e.clientX - d.startX,
      y: d.fromY + e.clientY - d.startY,
      r: pos.current.r * 0.7 + swing * 0.3,
    };
    apply();
  };

  const onPointerEnd = () => {
    const el = ref.current;
    if (!drag.current || !el) return;
    drag.current = null;
    delete el.dataset["grabbed"];
    // Land slightly crooked, the way a dropped thing does.
    const { x, y } = pos.current;
    pos.current.r = (Math.abs(Math.round(x * 7 + y * 3)) % 15) - 7;
    apply();
  };

  return (
    <span
      ref={ref}
      className={cn("grabbable", className)}
      style={style}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
    >
      {children}
    </span>
  );
}
