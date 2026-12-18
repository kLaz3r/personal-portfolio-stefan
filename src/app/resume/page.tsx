import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import PrintButton from "../../components/PrintButton";
import { projects } from "../../data/projects";
import { profile } from "../../data/profile";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Stefan Nasturas, full-stack developer — experience, education, technical skills, and selected projects.",
  alternates: {
    canonical: "/resume",
  },
};

const ResumePage = () => {
  return (
    <div className="pt-24 pb-16 md:pt-28">
      <div className="mx-auto max-w-4xl px-6 print-full-width">
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md font-montserrat text-sm font-semibold text-text-secondary transition-colors hover:text-brand-text"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to portfolio
          </Link>
          <PrintButton />
        </div>

        <article className="rounded-2xl border border-brand-primary/30 bg-surface p-6 shadow-sm md:p-10 print:rounded-none print:border-0 print:bg-transparent print:p-0 print:shadow-none">
          <header className="border-b-2 border-brand-primary/40 pb-6">
            <h1 className="font-montserrat text-4xl font-bold text-foreground md:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-1 font-montserrat text-xl font-semibold text-brand-text">
              {profile.role}
            </p>
            <address className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm not-italic text-text-secondary">
              <span>{profile.location}</span>
              <a
                href={`mailto:${profile.email}`}
                className="rounded-sm underline decoration-brand-primary/50 underline-offset-4 hover:text-brand-text"
              >
                {profile.email}
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm underline decoration-brand-primary/50 underline-offset-4 hover:text-brand-text"
              >
                <FaGithub className="h-4 w-4" aria-hidden="true" />
                github.com/kLaz3r
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm underline decoration-brand-primary/50 underline-offset-4 hover:text-brand-text"
              >
                <FaLinkedin className="h-4 w-4" aria-hidden="true" />
                linkedin.com/in/stefan-nasturas
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <span>{profile.siteUrl.replace(/^https?:\/\//, "")}</span>
            </address>
          </header>

          <div className="mt-8 space-y-9">
            <section aria-labelledby="resume-summary">
              <h2
                id="resume-summary"
                className="font-montserrat text-lg font-bold uppercase tracking-wider text-brand-text"
              >
                Summary
              </h2>
              <p className="mt-3 leading-relaxed text-text-secondary">
                Full-stack developer with a Computer Science degree and
                hands-on experience building web applications end to end:
                PostgreSQL schemas with Drizzle ORM, authenticated REST APIs
                with Next.js and Better Auth, real-time collaboration with
                Yjs/Hocuspocus, and responsive React/TypeScript interfaces. I
                care about typed boundaries, clear architecture, and tests for
                the flows that matter. Currently seeking a full-stack developer
                role.
              </p>
            </section>

            <section aria-labelledby="resume-skills" className="print-avoid-break">
              <h2
                id="resume-skills"
                className="font-montserrat text-lg font-bold uppercase tracking-wider text-brand-text"
              >
                Technical Skills
              </h2>
              <dl className="mt-3 space-y-2.5">
                {profile.skills.map((group) => (
                  <div
                    key={group.title}
                    className="grid gap-1 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-4"
                  >
                    <dt className="font-montserrat text-sm font-bold text-foreground">
                      {group.title}
                    </dt>
                    <dd className="text-sm leading-relaxed text-text-secondary">
                      {group.items.join(", ")}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby="resume-experience">
              <h2
                id="resume-experience"
                className="font-montserrat text-lg font-bold uppercase tracking-wider text-brand-text"
              >
                Experience
              </h2>
              <ol className="mt-4 space-y-6">
                {profile.experience.map((item) => (
                  <li key={item.role} className="print-avoid-break">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-montserrat text-base font-bold text-foreground">
                        {item.role}
                      </h3>
                      <span className="font-montserrat text-sm font-semibold text-brand-text">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-text-secondary">
                      {item.organisation}
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-text-secondary">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="resume-projects">
              <h2
                id="resume-projects"
                className="font-montserrat text-lg font-bold uppercase tracking-wider text-brand-text"
              >
                Selected Projects
              </h2>
              <ol className="mt-4 space-y-4">
                {projects.map((project) => (
                  <li
                    key={project.slug}
                    className="print-avoid-break rounded-xl border border-brand-primary/20 bg-background/60 p-4 print:border-0 print:bg-transparent print:p-0"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-montserrat text-base font-bold text-foreground">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="rounded-sm underline decoration-brand-primary/50 underline-offset-4 hover:text-brand-text"
                        >
                          {project.name}
                        </Link>
                      </h3>
                      <span className="font-montserrat text-sm font-semibold text-brand-text">
                        {project.timeframe}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                      {project.tagline}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                      <span className="font-semibold text-foreground">
                        Stack:
                      </span>{" "}
                      {project.stack
                        .flatMap((group) => group.items)
                        .slice(0, 8)
                        .join(", ")}
                    </p>
                    <p className="mt-1 text-xs text-text-secondary">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="font-semibold text-brand-text underline decoration-brand-primary/60 underline-offset-2"
                      >
                        Case study
                      </Link>
                      {" · "}
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brand-text underline decoration-brand-primary/60 underline-offset-2"
                      >
                        Live demo
                      </a>
                      {" · "}
                      <a
                        href={project.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-brand-text underline decoration-brand-primary/60 underline-offset-2"
                      >
                        Source
                      </a>
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="resume-education">
              <h2
                id="resume-education"
                className="font-montserrat text-lg font-bold uppercase tracking-wider text-brand-text"
              >
                Education
              </h2>
              <ol className="mt-4 space-y-5">
                {profile.education.map((item) => (
                  <li key={item.credential} className="print-avoid-break">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-montserrat text-base font-bold text-foreground">
                        {item.credential}
                      </h3>
                      <span className="font-montserrat text-sm font-semibold text-brand-text">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-text-secondary">
                      {item.institution}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                      {item.details}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="resume-languages" className="print-avoid-break">
              <h2
                id="resume-languages"
                className="font-montserrat text-lg font-bold uppercase tracking-wider text-brand-text"
              >
                Languages
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.languages.map((language) => (
                  <li
                    key={language.name}
                    className="rounded-full border border-brand-primary/30 bg-background px-3 py-1 text-sm text-foreground"
                  >
                    {language.name} — {language.level}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>

        <p className="no-print mt-6 text-center text-sm text-text-secondary">
          Prefer a file? Use the Print / Save as PDF button above to generate a
          PDF copy of this page.
        </p>
      </div>
    </div>
  );
};

export default ResumePage;
