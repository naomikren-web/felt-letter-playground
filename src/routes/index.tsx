import { createFileRoute } from "@tanstack/react-router";

import { NameHero } from "@/components/portfolio/name-hero";

const TITLE = "Naomi Krenitsyn — Product Designer";
const DESCRIPTION =
  "Naomi Krenitsyn, Denver-based product designer. I design by starting with people, then simplify the problem until it works.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="overflow-clip">
      <NameHero />
    </main>
  );
}
