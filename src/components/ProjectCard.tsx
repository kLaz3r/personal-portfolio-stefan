import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "../data/projects";
import ProjectImage from "./ProjectImage";

type ProjectCardProps = {
  project: Project;
};

const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <article className="card-surface reveal flex h-full flex-col overflow-hidden">
      <Link
        href={`/projects/${project.slug}`}
        className="group relative block overflow-hidden border-b border-brand-primary/30 bg-background-tertiary"
        aria-label={`Read the ${project.name} case study`}
      >
        <ProjectImage
          image={project.cover}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4 rounded-full border border-brand-primary/50 bg-background/90 px-3 py-1 font-montserrat text-xs font-bold text-foreground backdrop-blur">
          {String(project.order).padStart(2, "0")} · {project.timeframe}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6 md:p-7">
        <div>
          <p className="eyebrow mb-2">
            {project.role} · {project.status}
          </p>
          <h3 className="font-montserrat text-2xl font-bold text-foreground sm:text-3xl">
            <Link
              href={`/projects/${project.slug}`}
              className="rounded-sm transition-colors hover:text-brand-text"
            >
              {project.name}
            </Link>
          </h3>
          <p className="mt-3 leading-relaxed text-text-secondary">
            {project.tagline}
          </p>
        </div>

        <ul
          className="flex flex-wrap gap-2"
          aria-label={`${project.name} key technologies`}
        >
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-brand-primary/30 bg-background px-2.5 py-1 font-montserrat text-xs font-medium text-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-2">
          <Link
            href={`/projects/${project.slug}`}
            className="btn-primary px-5 py-2.5 text-sm"
          >
            Read case study
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-small"
            >
              Live demo
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {project.links.repo && (
            <a
              href={project.links.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-small"
            >
              <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
              Source
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
