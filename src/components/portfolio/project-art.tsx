/** Small ink drawings, one per project. Purely decorative. */
export function ProjectArt({ slug }: { slug: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 200"
      className="absolute inset-0 m-auto size-[62%]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {slug === "pocket-garden" ? (
        <>
          <path d="M66 122h68v10H66zM71 132l7 42h44l7-42" />
          <path d="M100 122c-2-24 4-40 0-66" />
          <path d="M100 96c-20-4-31-18-29-30 16 2 28 14 29 30ZM100 80c19-3 31-17 29-30-16 3-28 15-29 30Z" />
          <path d="M84 150h3M112 158h3M97 164h3" />
        </>
      ) : slug === "loop" ? (
        <>
          <circle cx="82" cy="96" r="40" />
          <circle cx="122" cy="108" r="40" />
          <circle cx="156" cy="46" r="5" />
          <path d="M40 160c14 8 30 10 44 6M150 150l8 6-9 5" />
        </>
      ) : slug === "tin-can" ? (
        <>
          <ellipse cx="56" cy="62" rx="20" ry="7" />
          <path d="M36 62v44a20 7 0 0 0 40 0V62M36 78a20 7 0 0 0 40 0" />
          <ellipse cx="146" cy="110" rx="20" ry="7" />
          <path d="M126 110v44a20 7 0 0 0 40 0v-44M126 126a20 7 0 0 0 40 0" />
          <path d="M56 113c6 58 78 40 90-3" />
        </>
      ) : (
        <>
          <rect x="38" y="44" width="78" height="24" rx="12" />
          <circle cx="148" cy="56" r="12" />
          <rect x="38" y="86" width="124" height="34" rx="2" />
          <path d="M50 103h46M50 110h28" />
          <rect x="38" y="138" width="52" height="24" rx="12" />
          <rect x="104" y="138" width="58" height="24" rx="2" />
          <path d="M143 51l10 10M153 51l-10 10" />
        </>
      )}
    </svg>
  );
}
