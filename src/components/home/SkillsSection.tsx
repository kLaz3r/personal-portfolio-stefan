import {
  Cloud,
  Database,
  FlaskConical,
  Monitor,
  Server,
  Terminal,
} from "lucide-react";
import { profile } from "../../data/profile";

const iconMap = {
  monitor: Monitor,
  server: Server,
  database: Database,
  test: FlaskConical,
  cloud: Cloud,
  terminal: Terminal,
} as const;

const SkillsSection = () => {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-clip border-b-2 border-background-tertiary bg-background pb-16 pt-20 md:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(var(--background-tertiary) 1.5px, transparent 1.5px)",
          backgroundSize: "26px 26px",
        }}
      />

      <div className="container relative z-10 mx-auto px-6">
        <div className="max-w-3xl">
          <p className="eyebrow">Toolkit</p>
          <h2
            id="skills-heading"
            className="mt-3 font-montserrat text-4xl font-bold text-foreground sm:text-5xl md:text-6xl"
          >
            Technical Toolkit
          </h2>
          <p className="mt-4 font-montserrat text-lg leading-relaxed text-text-secondary md:text-xl">
            Technologies grouped by where I use them. Every item listed is
            backed by a project in this portfolio or by my Computer Science
            coursework.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {profile.skills.map((group) => {
            const Icon = iconMap[group.icon];
            return (
              <div key={group.title} className="card-surface reveal p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-primary/40 bg-brand-primary/10 text-brand-text">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-montserrat text-xl font-bold text-foreground">
                    {group.title}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2" aria-label={group.title}>
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="max-w-full break-words rounded-full border border-brand-primary/30 bg-background px-3 py-1.5 font-montserrat text-sm text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
