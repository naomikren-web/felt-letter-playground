import { Link } from "@tanstack/react-router";

import { Seal } from "./seal";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 flex items-start justify-between px-5 py-5 sm:px-10 sm:py-7">
      <Link to="/" aria-label="Naomi Krenitsyn, home" className="block">
        <Seal className="size-20 sm:size-28" />
      </Link>
      <p className="caption pt-2 text-right text-muted-foreground">Product designer</p>
    </header>
  );
}
