/** Lighting filters that make a flat shape look pressed up out of the paper. Rendered once, in the root. */
export function EmbossDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="pointer-events-none absolute">
      <defs>
        <Emboss id="emboss" blur={3.4} scale={4.6} shadow={5} />
        <Emboss id="emboss-sm" blur={1.1} scale={1.9} shadow={1.6} />
      </defs>
    </svg>
  );
}

function Emboss({ id, blur, scale, shadow }: { id: string; blur: number; scale: number; shadow: number }) {
  return (
    <filter id={id} x="-25%" y="-25%" width="150%" height="160%" colorInterpolationFilters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation={blur} result="bump" />
      <feDiffuseLighting in="bump" surfaceScale={scale} diffuseConstant={1.2} lightingColor="#fdfbf7" result="lit">
        <feDistantLight azimuth={225} elevation={56} />
      </feDiffuseLighting>
      <feComposite in="lit" in2="SourceAlpha" operator="in" result="body" />
      <feGaussianBlur in="SourceAlpha" stdDeviation={shadow} result="soft" />
      <feOffset in="soft" dx={shadow * 0.6} dy={shadow * 1.1} result="cast" />
      <feComponentTransfer in="cast" result="shadow">
        <feFuncR type="linear" slope="0" intercept="0.24" />
        <feFuncG type="linear" slope="0" intercept="0.2" />
        <feFuncB type="linear" slope="0" intercept="0.17" />
        <feFuncA type="linear" slope="0.42" />
      </feComponentTransfer>
      <feOffset in="SourceAlpha" dx="0.6" dy="1" result="edgeOff" />
      <feComponentTransfer in="edgeOff" result="edge">
        <feFuncR type="linear" slope="0" intercept="0.3" />
        <feFuncG type="linear" slope="0" intercept="0.26" />
        <feFuncB type="linear" slope="0" intercept="0.22" />
        <feFuncA type="linear" slope="0.2" />
      </feComponentTransfer>
      <feMerge>
        <feMergeNode in="shadow" />
        <feMergeNode in="edge" />
        <feMergeNode in="body" />
      </feMerge>
    </filter>
  );
}
