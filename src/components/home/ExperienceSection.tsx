import { profile } from "../../data/profile";

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-clip border-b-2 border-background-tertiary bg-background pb-16 pt-20 md:pb-24"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-3xl">
          <p className="eyebrow">Background</p>
          <h2
            id="experience-heading"
            className="mt-3 font-montserrat text-4xl font-bold text-foreground sm:text-5xl md:text-6xl"
          >
            Experience &amp; Education
          </h2>
          <p className="mt-4 font-montserrat text-lg leading-relaxed text-text-secondary md:text-xl">
            Project work, print-production experience, and the formal
            foundation behind how I build software.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 font-montserrat text-2xl font-bold text-foreground">
              Experience
            </h3>
            <ol className="space-y-5">
              {profile.experience.map((item) => (
                <li key={item.role} className="card-surface reveal p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-montserrat text-xl font-bold text-foreground">
                      {item.role}
                    </h4>
                    <span className="rounded-full border border-brand-primary/40 bg-background px-3 py-1 font-montserrat text-xs font-semibold text-brand-text">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 font-montserrat text-sm font-medium text-text-secondary">
                    {item.organisation}
                  </p>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-text-secondary">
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
          </div>

          <div>
            <h3 className="mb-4 font-montserrat text-2xl font-bold text-foreground">
              Education
            </h3>
            <ol className="space-y-5">
              {profile.education.map((item) => (
                <li key={item.credential} className="card-surface reveal p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-montserrat text-xl font-bold text-foreground">
                      {item.credential}
                    </h4>
                    <span className="rounded-full border border-brand-primary/40 bg-background px-3 py-1 font-montserrat text-xs font-semibold text-brand-text">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-1 font-montserrat text-sm font-medium text-text-secondary">
                    {item.institution}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {item.details}
                  </p>
                </li>
              ))}
            </ol>

            <div className="card-surface reveal mt-5 p-6">
              <h3 className="font-montserrat text-xl font-bold text-foreground">
                Languages
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.languages.map((language) => (
                  <li
                    key={language.name}
                    className="rounded-full border border-brand-primary/30 bg-background px-3 py-1.5 font-montserrat text-sm text-foreground"
                  >
                    {language.name} — {language.level}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
