import Link from "next/link";
import { ExternalLink } from "lucide-react";
import CodeIcon from "../CodeIcon";
import ProjectCard from "../ProjectCard";
import { projects } from "../../data/projects";
import { profile } from "../../data/profile";

const ProjectsSection = () => {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-clip border-b-2 border-background-tertiary bg-background pb-16 pt-20 md:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-0 flex items-center justify-center opacity-70"
      >
        <CodeIcon
          width={200}
          height={290}
          className="pointer-events-none"
          style={{
            color: "var(--background-tertiary)",
            transform: "scale(900%)",
          }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center">Selected work</p>
          <h2
            id="projects-heading"
            className="mt-3 font-montserrat text-4xl font-bold text-foreground sm:text-5xl md:text-6xl"
          >
            Featured Projects
          </h2>
          <p className="mt-4 font-montserrat text-lg text-text-secondary md:text-xl">
            Full-stack products I designed, built, and documented — each with a
            detailed case study covering the problem, architecture, decisions,
            and trade-offs.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-7 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            More projects on GitHub
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-text-secondary">
          Looking for something specific?{" "}
          <Link
            href="/#contact"
            className="font-semibold text-brand-text underline decoration-brand-primary/60 underline-offset-4 hover:decoration-brand-primary"
          >
            Get in touch
          </Link>{" "}
          or view the{" "}
          <Link
            href="/resume"
            className="font-semibold text-brand-text underline decoration-brand-primary/60 underline-offset-4 hover:decoration-brand-primary"
          >
            resume
          </Link>
          .
        </p>
      </div>
    </section>
  );
};

export default ProjectsSection;
