import type { CSSProperties } from "react";

/** Little cut-paper scenes, one per project. Purely decorative. */
export function ProjectArt({ slug }: { slug: string }) {
  const c = (name: string) => ({ "--c": `var(--${name})` }) as CSSProperties;
  const shape = "shape absolute";

  if (slug === "pocket-garden") {
    return (
      <div aria-hidden className="relative size-full">
        <div className={`${shape} bottom-[12%] left-1/2 h-[30%] w-[34%] -translate-x-1/2 rounded-b-[40%] rounded-t-md`} style={c("tomato")} />
        <div className={`${shape} bottom-[40%] left-[48%] h-[38%] w-[4%] rounded-full`} style={c("foreground")} />
        <div className={`${shape} bottom-[52%] left-[24%] h-[22%] w-[26%] -rotate-12 rounded-[100%_0_100%_0]`} style={c("background")} />
        <div className={`${shape} bottom-[62%] left-[50%] h-[24%] w-[28%] rotate-12 rounded-[0_100%_0_100%]`} style={c("mustard")} />
      </div>
    );
  }
  if (slug === "loop") {
    return (
      <div aria-hidden className="relative size-full">
        <div className={`${shape} left-[14%] top-[18%] aspect-square w-[34%] rounded-full`} style={c("background")} />
        <div className={`${shape} left-[22%] top-[29%] aspect-square w-[18%] rounded-full`} style={c("periwinkle")} />
        <div className={`${shape} right-[12%] top-[38%] aspect-square w-[27%] rounded-full`} style={c("bubblegum")} />
        <div className={`${shape} bottom-[12%] left-[34%] aspect-square w-[16%] rounded-full`} style={c("mustard")} />
      </div>
    );
  }
  if (slug === "tin-can") {
    return (
      <div aria-hidden className="relative size-full">
        <div className={`${shape} left-[12%] top-[30%] h-[40%] w-[26%] -rotate-12 rounded-xl`} style={c("background")} />
        <div className={`${shape} right-[12%] top-[26%] h-[40%] w-[26%] rotate-12 rounded-xl`} style={c("mustard")} />
        <div className={`${shape} left-[34%] top-[48%] h-[3%] w-[34%] -rotate-3 rounded-full`} style={c("foreground")} />
        <div className={`${shape} bottom-[10%] left-[42%] aspect-square w-[12%] rounded-full`} style={c("bubblegum")} />
      </div>
    );
  }
  return (
    <div aria-hidden className="relative size-full">
      <div className={`${shape} left-[12%] top-[16%] h-[18%] w-[44%] rounded-full`} style={c("tomato")} />
      <div className={`${shape} right-[12%] top-[16%] aspect-square w-[14%] rounded-full`} style={c("background")} />
      <div className={`${shape} left-[12%] top-[42%] h-[18%] w-[76%] rounded-xl`} style={c("background")} />
      <div className={`${shape} bottom-[14%] left-[12%] h-[18%] w-[30%] rounded-full`} style={c("periwinkle")} />
      <div className={`${shape} bottom-[14%] right-[12%] h-[18%] w-[38%] rounded-xl`} style={c("sage")} />
    </div>
  );
}
