import Image from "next/image";
import Link from "next/link";
import { ArrowDown, FileText } from "lucide-react";
import { profile } from "../../data/profile";

const HeroSection = () => {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative overflow-clip border-b-2 border-background-tertiary pt-16 md:pt-20"
    >
      <div className="container mx-auto flex min-h-[calc(100svh-4rem)] flex-col items-start justify-between gap-10 px-6 py-12 md:flex-row md:items-center md:gap-8 md:py-16">
        <div className="animate-hero-left flex w-full flex-col items-start gap-6">
          <h1
            id="home-heading"
            className="font-montserrat text-[clamp(2rem,5.2vw,3.9rem)] font-bold leading-[1.08] text-foreground"
          >
            <span className="block">{profile.hero.greeting}</span>
            <span className="mt-1 block text-brand-text">
              {profile.hero.roleLine}
            </span>
            <span className="mt-3 inline-block max-w-full -skew-x-2 break-words bg-brand-primary px-3 py-1 text-[#141414]">
              <span className="inline-block skew-x-2">
                {profile.hero.highlight}
              </span>
            </span>
          </h1>

          <h2 className="max-w-xl font-montserrat text-lg leading-relaxed text-text-secondary md:text-xl">
            {profile.hero.description}
          </h2>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link href="/resume" className="btn-outline">
              <FileText className="h-4 w-4" aria-hidden="true" />
              Resume
            </Link>
            <a
              href="#contact"
              className="rounded-md px-2 py-2 font-montserrat text-sm font-semibold text-brand-text underline decoration-brand-primary/60 decoration-2 underline-offset-4 hover:decoration-brand-primary"
            >
              Get in touch
            </a>
          </div>

          <ul
            className="flex flex-wrap gap-x-5 gap-y-2 pt-2 font-montserrat text-sm text-text-secondary"
            aria-label="Quick facts"
          >
            <li>Bacău, Romania</li>
            <li aria-hidden="true">·</li>
            <li>Next.js · TypeScript · PostgreSQL</li>
            <li aria-hidden="true">·</li>
            <li>Open to full-stack roles</li>
          </ul>

          <a
            href="#projects"
            aria-label="Scroll to featured projects"
            className="animate-scroll-cue mt-2 hidden rounded-full p-1 text-brand-text md:inline-flex"
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 13l5 5 5-5" />
              <path d="M7 6l5 5 5-5" />
            </svg>
          </a>
        </div>

        <div className="animate-hero-right flex w-full items-center justify-end px-2 md:w-1/2 md:px-4">
          <Image
            src="/illustration.svg"
            width={700}
            height={900}
            alt="Illustration representing full-stack web development"
            priority
            quality={75}
            sizes="(max-width: 768px) 90vw, 45vw"
            className="h-auto w-full max-w-[560px] select-none opacity-95 drop-shadow-xl drop-shadow-brand-primary/15 dark:opacity-100"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
