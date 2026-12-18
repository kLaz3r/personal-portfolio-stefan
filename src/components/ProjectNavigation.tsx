import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "../data/projects";

type ProjectNavigationProps = {
  previous: Project | null;
  next: Project | null;
};

const ProjectNavigation = ({ previous, next }: ProjectNavigationProps) => {
  return (
    <nav
      aria-label="Case study navigation"
      className="mt-16 border-t border-brand-primary/30 pt-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {previous ? (
          <Link
            href={`/projects/${previous.slug}`}
            className="group card-surface flex flex-col gap-1 p-5 transition-colors hover:border-brand-primary"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-text">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Previous case study
            </span>
            <span className="font-montserrat text-xl font-bold text-foreground group-hover:text-brand-text">
              {previous.name}
            </span>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="group card-surface flex flex-col gap-1 p-5 text-left transition-colors hover:border-brand-primary sm:text-right"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-text sm:justify-end">
              Next case study
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-montserrat text-xl font-bold text-foreground group-hover:text-brand-text">
              {next.name}
            </span>
          </Link>
        ) : (
          <div />
        )}
      </div>
      <div className="mt-6 text-center">
        <Link
          href="/#projects"
          className="rounded-md font-montserrat text-sm font-semibold text-brand-text underline decoration-brand-primary/60 decoration-2 underline-offset-4 hover:decoration-brand-primary"
        >
          ← Back to all projects
        </Link>
      </div>
    </nav>
  );
};

export default ProjectNavigation;
