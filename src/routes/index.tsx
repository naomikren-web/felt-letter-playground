import { createFileRoute } from "@tanstack/react-router";

import { NameHero } from "@/components/portfolio/name-hero";

const TITLE = "Naomi Krenitsyn — Product Designer";
const DESCRIPTION =
  "Quiet, tactile product design by Naomi Krenitsyn. Pick up the letters.";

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
