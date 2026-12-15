import { Link } from "@tanstack/react-router";

import { MONOGRAM, Stitch } from "./stitch";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-6 sm:px-10">
      <Link to="/" aria-label="Naomi Krenitsyn, home" className="block">
        <Stitch rows={MONOGRAM} size={8} />
      </Link>
      <nav className="flex items-center gap-6 sm:gap-10">
        <Link to="/" hash="work" className="ink-link">
          Projects
        </Link>
        <Link to="/" hash="about" className="ink-link">
          About
        </Link>
      </nav>
    </header>
  );
}
