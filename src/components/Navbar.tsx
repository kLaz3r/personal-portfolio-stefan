"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";

const sectionIds = ["projects", "skills", "experience", "about", "contact"];

const navItems = [
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "about", label: "About", href: "/#about" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstFocusableRef = useRef<HTMLAnchorElement>(null);

  // Scroll spy for the single-page home anchors.
  useEffect(() => {
    if (pathname !== "/") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  // Mobile menu keyboard behavior: Escape closes, Tab stays inside, focus returns.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = mobileMenuRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      firstFocusableRef.current?.focus();
    }, 50);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen]);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  const isSectionActive = (id: string) => {
    if (pathname === "/") return activeSection === id;
    if (id === "projects" && pathname.startsWith("/projects")) return true;
    return false;
  };

  const isResumeActive = pathname === "/resume";

  return (
    <header className="no-print gpu-accelerated fixed left-0 right-0 top-0 z-50 border-b border-brand-primary/40 bg-background/75 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 md:h-20 md:px-6"
      >
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="flex shrink-0 items-center gap-2.5 rounded-md"
          aria-label="Stefan Nasturas — home"
        >
          <Image
            src="/Logo-light.svg"
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
            className="h-9 w-9 md:h-11 md:w-11 dark:hidden"
          />
          <Image
            src="/Logo-dark.svg"
            alt=""
            aria-hidden="true"
            width={40}
            height={40}
            className="hidden h-9 w-9 md:h-11 md:w-11 dark:block"
          />
          <span className="hidden font-montserrat text-base font-bold text-foreground sm:inline md:text-lg">
            Stefan Nasturas
          </span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex">
          <ul className="flex items-center gap-5 xl:gap-7">
            {navItems.map((item) => {
              const active = isSectionActive(item.id);
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={active ? "location" : undefined}
                    className={`rounded-md px-0.5 py-2 font-montserrat text-base font-semibold transition-colors duration-200 hover:text-brand-text xl:text-lg ${
                      active
                        ? "text-brand-text underline decoration-brand-primary decoration-2 underline-offset-8"
                        : "text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/resume"
              aria-current={isResumeActive ? "page" : undefined}
              className={`inline-flex items-center rounded-full border-2 border-brand-primary px-4 py-1.5 font-montserrat text-sm font-bold transition-colors ${
                isResumeActive
                  ? "bg-brand-primary text-[#141414]"
                  : "bg-transparent text-foreground hover:bg-brand-primary hover:text-[#141414]"
              }`}
            >
              Resume
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-full p-2.5 text-foreground transition-colors hover:bg-background-tertiary hover:text-brand-text"
              aria-label={
                theme === "light"
                  ? "Switch to dark mode"
                  : "Switch to light mode"
              }
            >
              {theme === "light" ? (
                <Moon className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Sun className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full p-2.5 text-foreground transition-colors hover:bg-background-tertiary hover:text-brand-text"
            aria-label={
              theme === "light"
                ? "Switch to dark mode"
                : "Switch to light mode"
            }
          >
            {theme === "light" ? (
              <Moon className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Sun className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="rounded-md p-2 text-foreground transition-colors hover:text-brand-text"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close main menu" : "Open main menu"}
          >
            {isOpen ? (
              <X className="h-8 w-8" aria-hidden="true" />
            ) : (
              <Menu className="h-8 w-8" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <div
        ref={mobileMenuRef}
        id="mobile-menu"
        hidden={!isOpen}
        className="border-t border-background-tertiary bg-background/95 backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto max-w-7xl px-4 py-4">
          <ul className="flex flex-col">
            {navItems.map((item, index) => (
              <li key={item.id}>
                <Link
                  ref={index === 0 ? firstFocusableRef : undefined}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={isSectionActive(item.id) ? "location" : undefined}
                  className={`flex items-center rounded-lg px-3 py-3 font-montserrat text-2xl font-semibold transition-colors hover:bg-background-tertiary ${
                    isSectionActive(item.id)
                      ? "text-brand-text"
                      : "text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 border-t border-background-tertiary pt-3">
              <Link
                href="/resume"
                onClick={closeMenu}
                aria-current={isResumeActive ? "page" : undefined}
                className="btn-primary w-full"
              >
                Resume
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
