import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import CaseStudySectionView from "../../../components/CaseStudySectionView";
import ProjectImage from "../../../components/ProjectImage";
import ProjectNavigation from "../../../components/ProjectNavigation";
import {
  getAdjacentProjects,
  getProject,
  projects,
} from "../../../data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  const ogImage = project.cover.unoptimized
    ? {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${project.name} — case study by Stefan Nasturas`,
      }
    : {
        url: project.cover.src,
        width: project.cover.width,
        height: project.cover.height,
        alt: project.cover.alt,
      };

  const title = `${project.name} — Case Study`;

  return {
    title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title: `${title} | Stefan Nasturas`,
      description: project.summary,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Stefan Nasturas`,
      description: project.summary,
      images: [ogImage.url],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <article className="pb-20">
      <header className="border-b-2 border-background-tertiary bg-background pt-24 md:pt-28">
        <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-md font-montserrat text-sm font-semibold text-text-secondary transition-colors hover:text-brand-text"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to projects
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-montserrat text-sm">
            <span className="eyebrow">Case study</span>
            <span aria-hidden="true" className="text-text-secondary">
              ·
            </span>
            <span className="font-semibold text-foreground">
              {project.status}
            </span>
            <span aria-hidden="true" className="text-text-secondary">
              ·
            </span>
            <span className="text-text-secondary">{project.timeframe}</span>
          </div>

          <h1 className="mt-3 font-montserrat text-4xl font-bold leading-tight text-foreground sm:text-5xl md:text-7xl">
            {project.name}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-text-secondary md:text-xl">
            {project.summary}
          </p>

          <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
            <div>
              <dt className="font-montserrat font-bold text-foreground">Role</dt>
              <dd className="mt-0.5 text-text-secondary">{project.role}</dd>
            </div>
            <div>
              <dt className="font-montserrat font-bold text-foreground">
                Timeframe
              </dt>
              <dd className="mt-0.5 text-text-secondary">{project.timeframe}</dd>
            </div>
            <div>
              <dt className="font-montserrat font-bold text-foreground">
                Status
              </dt>
              <dd className="mt-0.5 text-text-secondary">{project.status}</dd>
            </div>
          </dl>
          {project.statusDetail && (
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-text-secondary">
              {project.statusDetail}
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Live demo
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {project.links.repo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <FaGithub className="h-4 w-4" aria-hidden="true" />
                Source code
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {project.links.additional?.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-small"
              >
                {link.label}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>

          <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl border border-brand-primary/25 bg-surface p-4"
              >
                <dt className="font-montserrat text-xs font-bold uppercase tracking-wider text-brand-text">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-sm leading-snug text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mx-auto max-w-6xl px-6 pb-10">
          <figure className="overflow-hidden rounded-2xl border border-brand-primary/40 bg-background-tertiary shadow-lg shadow-brand-primary/10">
            <ProjectImage
              image={project.cover}
              sizes="(max-width: 1200px) 100vw, 1152px"
              priority
              className="h-auto w-full"
            />
            <figcaption className="border-t border-brand-primary/20 bg-surface px-4 py-3 text-xs leading-relaxed text-text-secondary md:text-sm">
              {project.cover.caption}
            </figcaption>
          </figure>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 pt-12 lg:grid-cols-[minmax(0,1fr)_270px] lg:gap-14">
        <div className="min-w-0">
          <nav
            aria-label="Case study sections"
            className="mb-10 rounded-2xl border border-brand-primary/25 bg-surface p-5 lg:hidden"
          >
            <p className="font-montserrat text-sm font-bold uppercase tracking-wider text-brand-text">
              On this page
            </p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded-md py-1 text-sm font-medium text-text-secondary hover:text-brand-text"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-14">
            {project.sections.map((section) => (
              <CaseStudySectionView key={section.id} section={section} />
            ))}
          </div>
        </div>

        <aside className="space-y-5 self-start lg:sticky lg:top-28">
          <nav
            aria-label="Case study sections"
            className="card-surface hidden p-5 lg:block"
          >
            <p className="font-montserrat text-sm font-bold uppercase tracking-wider text-brand-text">
              On this page
            </p>
            <ul className="mt-3 space-y-2 border-l border-background-tertiary pl-3">
              {project.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block rounded-sm text-sm leading-snug text-text-secondary transition-colors hover:text-brand-text"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="card-surface p-5">
            <h2 className="font-montserrat text-base font-bold text-foreground">
              Tech stack
            </h2>
            <div className="mt-3 space-y-4">
              {project.stack.map((group) => (
                <div key={group.category}>
                  <h3 className="font-montserrat text-xs font-bold uppercase tracking-wider text-brand-text">
                    {group.category}
                  </h3>
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="max-w-full break-words rounded-full border border-brand-primary/25 bg-background px-2.5 py-0.5 text-xs text-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="card-surface p-5">
            <h2 className="font-montserrat text-base font-bold text-foreground">
              Links
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {project.links.live && (
                <li>
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm font-semibold text-brand-text underline decoration-brand-primary/50 underline-offset-4 hover:decoration-brand-primary"
                  >
                    Live demo
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              )}
              {project.links.repo && (
                <li>
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm font-semibold text-brand-text underline decoration-brand-primary/50 underline-offset-4 hover:decoration-brand-primary"
                  >
                    Source code
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              )}
              {project.links.additional?.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm font-semibold text-brand-text underline decoration-brand-primary/50 underline-offset-4 hover:decoration-brand-primary"
                  >
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/#projects"
                  className="inline-flex items-center gap-1.5 rounded-sm font-semibold text-foreground underline decoration-brand-primary/50 underline-offset-4 hover:text-brand-text"
                >
                  All projects
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <ProjectNavigation previous={previous} next={next} />
      </div>
    </article>
  );
}
