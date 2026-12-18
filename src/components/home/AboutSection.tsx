import Image from "next/image";
import { BLUR_DATA_URL } from "../../lib/blur-data-url";
import QuestionMarkIcon from "../QuestionMarkIcon";
import { profile } from "../../data/profile";

const AboutSection = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-clip border-b-2 border-background-tertiary bg-background pb-16 pt-20 md:pb-24"
    >
      <div className="container mx-auto flex w-full flex-col items-center justify-between gap-12 px-6 lg:flex-row">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">Profile</p>
          <h2
            id="about-heading"
            className="mt-3 font-montserrat text-4xl font-bold text-foreground sm:text-5xl md:text-6xl"
          >
            About Me
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-foreground">
            {profile.about.intro}
          </p>
          <div className="case-study-copy mt-4 text-base leading-relaxed text-text-secondary md:text-lg">
            {profile.about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {profile.about.principles.map((principle) => (
              <li
                key={principle}
                className="flex items-start gap-2.5 rounded-xl border border-brand-primary/25 bg-surface px-4 py-3 text-sm leading-snug text-foreground"
              >
                <span
                  aria-hidden="true"
                  className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-primary"
                />
                {principle}
              </li>
            ))}
          </ul>

          <dl className="mt-7 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-montserrat font-bold text-foreground">
                Based in
              </dt>
              <dd className="text-text-secondary">{profile.location}</dd>
            </div>
            <div>
              <dt className="font-montserrat font-bold text-foreground">
                Focus
              </dt>
              <dd className="text-text-secondary">
                Full-stack web applications, TypeScript, PostgreSQL
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative shrink-0">
          <QuestionMarkIcon
            width={200}
            height={290}
            className="pointer-events-none absolute -z-10"
            style={{
              color: "var(--background-tertiary)",
              transform: "translate(-20%, 20%) scale(500%)",
            }}
          />
          <div className="reveal relative h-[380px] w-[260px] overflow-hidden rounded-2xl border border-brand-primary shadow-md shadow-brand-primary/30 sm:h-[480px] sm:w-[330px] md:h-[600px] md:w-[420px]">
            <Image
              src="/portrait.webp"
              alt="Portrait of Stefan Nasturas"
              fill
              loading="lazy"
              quality={75}
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              sizes="(max-width: 640px) 260px, (max-width: 768px) 330px, 420px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
