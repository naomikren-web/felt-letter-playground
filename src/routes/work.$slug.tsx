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
      <h1 className="font-display text-5xl font-black">{title}</h1>
      <p className="mt-4 text-lg text-foreground/80">{body}</p>
      <Link to="/" hash="work" className="press-button mt-8 bg-primary text-primary-foreground">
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

  return (
    <main className="mx-auto max-w-4xl overflow-x-clip px-5 pb-24 pt-32 sm:px-10">
      <Link to="/" hash="work" className="squiggle-link font-bold">
        &larr; All projects
      </Link>

      <p className="font-hand mt-10 -rotate-2 text-3xl text-muted-foreground">
        {project.kind}, {project.year}
      </p>
      <h1 className="font-display mt-2 text-[clamp(3rem,11vw,7.5rem)] font-black leading-none">
        <span className="cutout" style={{ "--c": `var(--${project.color})` } as CSSProperties}>
          {project.title}
        </span>
      </h1>
      <p className="mt-6 max-w-2xl text-xl text-foreground/80 sm:text-2xl">{project.blurb}</p>

      <div className="paper mt-12 rotate-1 bg-card p-4">
        <span className="tape" aria-hidden />
        <div
          className="shape aspect-16/9 overflow-hidden rounded-md"
          style={{ "--c": `var(--${project.color})` } as CSSProperties}
        >
          <div className="mx-auto aspect-4/3 h-full">
            <ProjectArt slug={project.slug} />
          </div>
        </div>
      </div>

      <dl className="mt-16 grid gap-12 md:grid-cols-[14rem_1fr]">
        <dt className="font-hand text-3xl text-muted-foreground">My part</dt>
        <dd className="text-xl">{project.role}</dd>

        <dt className="font-hand text-3xl text-muted-foreground">The itch</dt>
        <dd className="text-xl">{project.problem}</dd>

        <dt className="font-hand text-3xl text-muted-foreground">What I did</dt>
        <dd>
          <ul className="space-y-4 text-xl">
            {project.approach.map((step) => (
              <li key={step} className="flex gap-4">
                <span aria-hidden className="shape mt-2 size-3 shrink-0 rounded-full" style={{ "--c": `var(--${project.color})` } as CSSProperties} />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </dd>

        <dt className="font-hand text-3xl text-muted-foreground">How it landed</dt>
        <dd className="text-xl">{project.outcome}</dd>
      </dl>

      <div className="mt-20 flex flex-wrap items-center justify-between gap-6 border-t-2 border-dashed border-border pt-10">
        <p className="font-hand text-3xl text-muted-foreground">next on the desk</p>
        <Link
          to="/work/$slug"
          params={{ slug: next.slug }}
          className="press-button bg-primary text-primary-foreground"
        >
          {next.title} <span aria-hidden>→</span>
        </Link>
      </div>
    </main>
  );
}
