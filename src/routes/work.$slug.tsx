import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import { ProjectArt } from "@/components/portfolio/project-art";
import { getProject, projects } from "@/lib/projects";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    const next = projects[(projects.indexOf(project) + 1) % projects.length] ?? project;
    return { project, next: { slug: next.slug, title: next.title } };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project — Naomi Krenitsyn" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.project.title} — Naomi Krenitsyn`;
    const description = loaderData.project.blurb;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CaseStudy,
  notFoundComponent: MissingProject,
  errorComponent: BrokenProject,
});

function Message({ title, body }: { title: string; body: string }) {
  return (
    <main className="mx-auto flex min-h-svh max-w-xl flex-col items-center justify-center px-5 text-center">
      <h1 className="font-display text-6xl font-light italic">{title}</h1>
      <p className="mt-5 text-2xl">{body}</p>
      <Link to="/" hash="work" className="ink-button mt-10">
        Back to the projects
      </Link>
    </main>
  );
}

function MissingProject() {
  return <Message title="That one's gone missing" body="This project isn't on the desk anymore." />;
}

function BrokenProject({ error }: ErrorComponentProps) {
  console.error(error);
  return <Message title="Something came unstuck" body="This project didn't load. Try another one." />;
}

function CaseStudy() {
  const { project, next } = Route.useLoaderData();
  const labels = "caption pt-2 text-muted-foreground";

  return (
    <main className="mx-auto max-w-5xl overflow-x-clip px-5 pb-24 pt-32 sm:px-10">
      <Link to="/" hash="work" className="ink-link">
        &larr; All projects
      </Link>

      <p className="caption mt-14 text-muted-foreground">
        {project.kind} &mdash; {project.year}
      </p>
      <h1 className="font-display mt-3 text-[clamp(3.5rem,13vw,10rem)] font-light italic leading-[0.9]">
        {project.title}
      </h1>
      <p className="mt-8 max-w-2xl text-2xl leading-snug sm:text-3xl">{project.blurb}</p>

      <div
        className="paper mt-16 aspect-4/3 rotate-[0.6deg] sm:aspect-16/9"
        style={{ "--c": `var(--${project.color})` } as CSSProperties}
      >
        <span className="tape" aria-hidden />
        <ProjectArt slug={project.slug} />
      </div>

      <dl className="mt-20 grid gap-x-12 gap-y-4 border-t border-foreground/40 pt-10 md:grid-cols-[12rem_1fr] md:gap-y-12">
        <dt className={labels}>(a) My part</dt>
        <dd className="mb-8 text-2xl leading-snug md:mb-0">{project.role}</dd>

        <dt className={labels}>(b) The itch</dt>
        <dd className="mb-8 text-2xl leading-snug md:mb-0">{project.problem}</dd>

        <dt className={labels}>(c) What I did</dt>
        <dd className="mb-8 md:mb-0">
          <ul className="space-y-4 text-2xl leading-snug">
            {project.approach.map((step) => (
              <li key={step} className="flex gap-4">
                <span aria-hidden className="font-mono text-base leading-8 text-mauve">
                  ×
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </dd>

        <dt className={labels}>(d) How it landed</dt>
        <dd className="text-2xl leading-snug">{project.outcome}</dd>
      </dl>

      <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t border-foreground/40 pt-10">
        <p className="caption text-muted-foreground">Next on the desk</p>
        <Link to="/work/$slug" params={{ slug: next.slug }} className="ink-button">
          {next.title} <span aria-hidden>→</span>
        </Link>
      </div>
    </main>
  );
}
