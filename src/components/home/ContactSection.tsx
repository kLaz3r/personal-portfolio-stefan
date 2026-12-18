import Image from "next/image";
import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../../data/profile";

const ContactSection = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-clip bg-background pb-20 pt-20 md:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      >
        <Image
          src="/Logo-light.svg"
          alt=""
          width={400}
          height={470}
          className="pointer-events-none absolute right-0 top-1/2 max-w-none -translate-y-1/2 translate-x-1/4 select-none opacity-10 grayscale dark:hidden"
        />
        <Image
          src="/Logo-dark.svg"
          alt=""
          width={400}
          height={470}
          className="pointer-events-none absolute right-0 top-1/2 hidden max-w-none -translate-y-1/2 translate-x-1/4 select-none opacity-10 grayscale dark:block"
        />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="mb-5 flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-10 bg-brand-primary/60" />
            <span className="eyebrow">Let&apos;s talk</span>
            <span aria-hidden="true" className="h-[2px] w-10 bg-brand-primary/60" />
          </div>

          <h2
            id="contact-heading"
            className="font-montserrat text-4xl font-bold text-foreground sm:text-5xl md:text-6xl"
          >
            Open to full-stack opportunities
          </h2>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-secondary">
            I&apos;m looking for full-stack developer roles where I can own
            features from database to interface. If my work fits your team,
            send me an email or reach out on LinkedIn.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary">
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email me
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <FaLinkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <FaGithub className="h-4 w-4" aria-hidden="true" />
              GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-text-secondary">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-md underline decoration-brand-primary/50 underline-offset-4 hover:text-brand-text"
            >
              {profile.email}
            </a>
            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 rounded-md font-semibold text-brand-text underline decoration-brand-primary/50 underline-offset-4 hover:decoration-brand-primary"
            >
              View resume
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
