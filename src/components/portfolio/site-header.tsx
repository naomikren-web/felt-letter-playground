import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-5 sm:px-10">
      <Link to="/" aria-label="Naomi Krenitsyn, home" className="flex items-center gap-3">
        <img src="/favicon.svg" alt="" width={44} height={44} className="size-11 -rotate-6" />
        <span className="font-hand hidden text-2xl sm:inline">Naomi K.</span>
      </Link>
      <nav className="flex items-center gap-5 text-sm font-medium sm:gap-8 sm:text-base">
        <Link to="/" hash="work" className="squiggle-link">
          Projects
        </Link>
        <Link to="/" hash="about" className="squiggle-link">
          About
        </Link>
      </nav>
    </header>
  );
}
