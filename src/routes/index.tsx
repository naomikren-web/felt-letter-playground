import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import { NameHero } from "@/components/portfolio/name-hero";
import { ProjectArt } from "@/components/portfolio/project-art";
import { projects } from "@/lib/projects";

const TITLE = "Naomi Krenitsyn — Product Designer";
const DESCRIPTION =
  "Playful, tactile product design by Naomi Krenitsyn. Grab the letters, then browse the projects.";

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

const CARD_TILTS = ["-2deg", "1.5deg", "2deg", "-1.5deg"];

function Index() {
  return (
    <main className="overflow-x-clip">
      <NameHero />

      <section id="work" className="mx-auto max-w-6xl scroll-mt-10 px-5 py-20 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-5xl font-black sm:text-7xl">Projects</h2>
          <p className="font-hand -rotate-2 text-2xl text-muted-foreground sm:text-3xl">
            pick one up, have a look &rarr;
          </p>
        </div>

        <ul className="mt-14 grid gap-x-10 gap-y-16 sm:grid-cols-2">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <Link
                to="/work/$slug"
                params={{ slug: project.slug }}
                className="project-card paper block bg-card p-4 pb-6"
                style={{ rotate: CARD_TILTS[i % CARD_TILTS.length] ?? "0deg" }}
              >
                <span className="tape" aria-hidden />
                <div
                  className="shape aspect-4/3 overflow-hidden rounded-md"
                  style={{ "--c": `var(--${project.color})` } as CSSProperties}
                >
                  <ProjectArt slug={project.slug} />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4 px-1">
                  <h3 className="font-display text-3xl font-black">{project.title}</h3>
                  <span className="font-hand text-2xl text-muted-foreground">{project.year}</span>
                </div>
                <p className="mt-1 px-1 text-sm font-bold uppercase tracking-widest text-muted-foreground">
                  {project.kind}
                </p>
                <p className="mt-3 px-1 text-lg text-foreground/80">{project.blurb}</p>
                <p className="squiggle-link mt-4 px-1 font-bold">Read the case study &rarr;</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="mx-auto max-w-6xl scroll-mt-10 px-5 py-20 sm:px-10">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_1.1fr]">
          <div className="paper -rotate-2 bg-accent p-8 text-accent-foreground sm:p-10">
            <span className="tape" aria-hidden />
            <p className="font-hand text-3xl leading-snug sm:text-4xl">
              I start with scissors and paper, and only open the computer once the idea can
              survive being held.
            </p>
          </div>
          <div>
            <h2 className="font-display text-5xl font-black sm:text-6xl">About</h2>
            <p className="mt-6 text-lg text-foreground/80 sm:text-xl">
              I&rsquo;m Naomi, a product designer who cares about how things feel in the hand,
              even when they live behind glass. I like small teams, messy first drafts and
              buttons that are satisfying to press.
            </p>
            <Link to="/" hash="work" className="press-button mt-8 bg-primary text-primary-foreground">
              Browse the projects <span aria-hidden>↑</span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="px-5 pb-12 pt-8 text-center sm:px-10">
        <p className="font-hand text-2xl text-muted-foreground">
          made with paper, glue &amp; pixels &mdash; &copy; 2026 Naomi Krenitsyn
        </p>
      </footer>
    </main>
  );
}
