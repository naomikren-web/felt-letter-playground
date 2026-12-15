import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import { NameHero } from "@/components/portfolio/name-hero";
import { ProjectArt } from "@/components/portfolio/project-art";
import { projects } from "@/lib/projects";

const TITLE = "Naomi Krenitsyn — Product Designer";
const DESCRIPTION =
  "Quiet, tactile product design by Naomi Krenitsyn. Pick up the letters, then browse the projects.";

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

const ASPECTS = ["aspect-3/4", "aspect-square", "aspect-4/5", "aspect-5/6"];

function Index() {
  return (
    <main className="overflow-x-clip">
      <NameHero />

      <section id="work" className="mx-auto max-w-7xl scroll-mt-10 px-5 py-24 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-foreground/40 pb-5">
          <h2 className="font-display text-6xl font-light italic leading-none sm:text-8xl">Projects</h2>
          <p className="caption text-muted-foreground">
            ({projects.length}) case studies &mdash; open one
          </p>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <Link to="/work/$slug" params={{ slug: project.slug }} className="project-card block">
                <span className="caption text-muted-foreground">({i + 1})</span>
                <div
                  className={`project-panel paper mt-3 ${ASPECTS[i % ASPECTS.length] ?? "aspect-square"}`}
                  style={{ "--c": `var(--${project.color})` } as CSSProperties}
                >
                  <span className="tape" aria-hidden />
                  <ProjectArt slug={project.slug} />
                </div>
                <h3 className="font-display mt-6 text-4xl font-light italic leading-none">
                  {project.title}
                </h3>
                <p className="caption mt-3 text-muted-foreground">
                  {project.kind} &mdash; {project.year}
                </p>
                <p className="mt-3 text-xl leading-snug">{project.blurb}</p>
                <p className="ink-link mt-5">Read the case study &rarr;</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="mx-auto max-w-7xl scroll-mt-10 px-5 py-24 sm:px-10">
        <div className="grid items-center gap-14 md:grid-cols-[1fr_1.1fr] md:gap-20">
          <div className="relative mx-auto w-full max-w-md">
            <div className="paper absolute inset-0 translate-x-5 translate-y-6 rotate-2" aria-hidden />
            <div className="vellum relative -rotate-1 px-8 py-14 sm:px-10">
              <span className="tape" aria-hidden />
              <p className="caption text-mauve">Fig. 2 &mdash; a note to self</p>
              <p className="font-display mt-6 text-3xl font-light italic leading-tight sm:text-4xl">
                I start with scissors and paper, and only open the computer once the idea can
                survive being held.
              </p>
            </div>
          </div>
          <div>
            <p className="caption text-muted-foreground">(About)</p>
            <h2 className="font-display mt-3 text-6xl font-light italic leading-none sm:text-7xl">
              Hello, I&rsquo;m Naomi
            </h2>
            <p className="mt-8 max-w-xl text-2xl leading-snug">
              A product designer who cares about how things feel in the hand, even when they live
              behind glass. I like small teams, messy first drafts and details you only notice the
              second time.
            </p>
            <Link to="/" hash="work" className="ink-button mt-10">
              Browse the projects <span aria-hidden>↑</span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="caption mx-auto flex max-w-7xl flex-wrap justify-between gap-3 border-t border-foreground/40 px-5 py-8 text-muted-foreground sm:px-10">
        <span>Paper, ink &amp; pixels</span>
        <span>&copy; 2026 Naomi Krenitsyn</span>
      </footer>
    </main>
  );
}
