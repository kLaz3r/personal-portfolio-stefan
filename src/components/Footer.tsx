import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/profile";

const Footer = () => {
  return (
    <footer className="no-print border-t border-brand-primary/40 bg-background px-6 py-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col-reverse items-center justify-between gap-6 md:flex-row">
        <div className="text-center font-montserrat text-sm text-text-secondary md:text-left">
          <p>© {new Date().getFullYear()} Stefan Nasturas. All rights reserved.</p>
          <p className="mt-1">
            Full-Stack Developer · Bacău, Romania
          </p>
        </div>
        <ul className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <li>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md px-2 py-1 font-montserrat text-sm font-semibold text-foreground transition-colors hover:text-brand-text"
            >
              <FaGithub className="h-5 w-5" aria-hidden="true" />
              GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md px-2 py-1 font-montserrat text-sm font-semibold text-foreground transition-colors hover:text-brand-text"
            >
              <FaLinkedin className="h-5 w-5" aria-hidden="true" />
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-md px-2 py-1 font-montserrat text-sm font-semibold text-foreground transition-colors hover:text-brand-text"
            >
              Email
            </a>
          </li>
          <li>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-md px-2 py-1 font-montserrat text-sm font-semibold text-foreground transition-colors hover:text-brand-text"
            >
              Resume
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
