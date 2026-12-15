/**
 * Lighting filters that turn a flat shape into hand-embossed silver foil: the shape is fattened into a
 * foil sheet, its centre is pushed up into a ridge, crinkled with noise, then lit like metal.
 * Rendered once, in the root.
 */
export function EmbossDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="pointer-events-none absolute">
      <defs>
        <Foil id="emboss" rim={2} spread={7} blur={4} scale={10} shadow={5} crinkle="0.022 0.05" />
        <Foil id="emboss-sm" rim={1.1} spread={2.5} blur={1.5} scale={4.5} shadow={2} crinkle="0.06 0.13" />
      </defs>
    </svg>
  );
}

function Foil({
  id,
  rim,
  spread,
  blur,
  scale,
  shadow,
  crinkle,
}: {
  id: string;
  rim: number;
  spread: number;
  blur: number;
  scale: number;
  shadow: number;
  crinkle: string;
}) {
  const light = <feDistantLight azimuth={225} elevation={60} />;
  return (
    <filter id={id} x="-80%" y="-40%" width="260%" height="190%" colorInterpolationFilters="sRGB">
      <feMorphology in="SourceAlpha" operator="dilate" radius={spread} result="fat" />
      <feGaussianBlur in="fat" stdDeviation="0.5" result="sheet" />
      <feGaussianBlur in="SourceAlpha" stdDeviation={blur} result="ridge" />
      <feTurbulence type="fractalNoise" baseFrequency={crinkle} numOctaves={2} seed={7} result="noise" />
      <feComposite in="ridge" in2="noise" operator="arithmetic" k1="0" k2="0.8" k3="0.3" k4="0" result="bump" />
      <feDiffuseLighting in="bump" surfaceScale={scale} diffuseConstant={1.1} lightingColor="#d3d6db" result="matte">
        {light}
      </feDiffuseLighting>
      <feSpecularLighting
        in="bump"
        surfaceScale={scale}
        specularConstant={0.9}
        specularExponent={24}
        lightingColor="#ffffff"
        result="shine"
      >
        {light}
      </feSpecularLighting>
      <feComposite in="shine" in2="matte" operator="arithmetic" k1="0" k2="1" k3="1" k4="0.1" result="metal" />
      <feComposite in="metal" in2="sheet" operator="in" result="body" />
      {/* A dark pewter edge around the foil: the part of the name that meets 3:1 contrast with the page. */}
      <feMorphology in="SourceAlpha" operator="dilate" radius={spread + rim} result="rimFat" />
      <feGaussianBlur in="rimFat" stdDeviation="0.45" result="rimShape" />
      <feFlood floodColor="#48525e" result="rimColor" />
      <feComposite in="rimColor" in2="rimShape" operator="in" result="rim" />
      <feGaussianBlur in="fat" stdDeviation={shadow} result="soft" />
      <feOffset in="soft" dx={shadow * 0.5} dy={shadow} result="cast" />
      <feComponentTransfer in="cast" result="shadow">
        <feFuncR type="linear" slope="0" intercept="0.16" />
        <feFuncG type="linear" slope="0" intercept="0.18" />
        <feFuncB type="linear" slope="0" intercept="0.24" />
        <feFuncA type="linear" slope="0.55" />
      </feComponentTransfer>
      <feMerge>
        <feMergeNode in="shadow" />
        <feMergeNode in="rim" />
        <feMergeNode in="body" />
      </feMerge>
    </filter>
  );
}
