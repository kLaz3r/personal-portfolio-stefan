import type { Metadata } from "next";
import AboutSection from "../components/home/AboutSection";
import ContactSection from "../components/home/ContactSection";
import ExperienceSection from "../components/home/ExperienceSection";
import HeroSection from "../components/home/HeroSection";
import ProjectsSection from "../components/home/ProjectsSection";
import SkillsSection from "../components/home/SkillsSection";
import { SITE_URL, profile } from "../data/profile";

export const metadata: Metadata = {
  title: "Stefan Nasturas — Full-Stack Developer",
  description:
    "Portfolio of Stefan Nasturas, a full-stack developer from Bacău, Romania. Case studies of full-stack applications built with Next.js, TypeScript, PostgreSQL, Drizzle ORM, and modern cloud tooling.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Stefan Nasturas — Full-Stack Developer",
    description:
      "Full-stack developer building web applications with Next.js, TypeScript, PostgreSQL, and modern cloud tooling.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Stefan Nasturas — Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stefan Nasturas — Full-Stack Developer",
    description:
      "Full-stack developer building web applications with Next.js, TypeScript, PostgreSQL, and modern cloud tooling.",
    images: ["/og-image.png"],
  },
};

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
    jobTitle: profile.role,
    email: profile.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bacău",
      addressCountry: "RO",
    },
    sameAs: [profile.links.github, profile.links.linkedin],
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Vasile Alecsandri University of Bacău",
      },
    ],
    knowsAbout: [
      "Full-stack web development",
      "TypeScript",
      "React",
      "Next.js",
      "PostgreSQL",
      "Drizzle ORM",
      "Node.js",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
