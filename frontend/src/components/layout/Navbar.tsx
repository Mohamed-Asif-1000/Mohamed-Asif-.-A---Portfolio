"use client";
// Sticky navigation with scroll tracking and a compact mobile menu.

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { spaceGrotesk } from "@/lib/fonts";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const pendingNavigationRef = useRef<string | null>(null);

  // Add the blurred header once the page has moved.
  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 40);
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Highlight the section that crosses the active band in the viewport.
  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );

    sectionIds.forEach((id) => {
      const ele = document.getElementById(id);
      if (ele) observer.observe(ele);
    });
    return () => observer.disconnect();
  }, []);

  // Allow Escape to close the mobile menu.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMobileMenuOpen]);

  const handleMobileNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();

    const target = document.getElementById(href.slice(1));

    if (!target) return;

    pendingNavigationRef.current = href;
    setIsMobileMenuOpen(false);
  };

  const completeMobileNavigation = () => {
    const href = pendingNavigationRef.current;

    if (!href) return;

    pendingNavigationRef.current = null;

    window.history.pushState(null, "", href);

    document.getElementById(href.slice(1))?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      <motion.nav
        initial={false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        aria-label="Primary"
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-16 py-4 flex items-center justify-between transition-all duration-300 ${isScrolled ? "bg-[#0a0f1e]/90 backdrop-blur-md border-b border-violet-600/20" : ""} `}
      >
        {/* Portfolio home link. */}
        <a
          href="#hero"
          className="font-mono text-sm text-violet-400 tracking-widest hover:text-violet-300 transition-colors"
        >
          &lt; <span className="text-emerald-400">Asif</span>.dev/&gt;
        </a>

        {/* Full navigation for desktop layouts. */}
        <ul className="hidden lg:flex gap-8 list-none items-center">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");

            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`${spaceGrotesk.className} relative text-[15px] font-medium tracking-wide pb-1.5 transition-colors duration-200 group ${
                    isActive
                      ? "text-violet-400"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {link.label}
                  {/* Show the underline for the active section or on hover. */}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-emerald-400 transition-all duration-300 origin-left
                            ${
                              isActive
                                ? "scale-x-100 opacity-100"
                                : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                            }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu toggle. */}
        <button
          ref={toggleRef}
          type="button"
          className="lg:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {/* Animate the menu icon into a close icon. */}
          <motion.span
            animate={{
              rotate: isMobileMenuOpen ? 45 : 0,
              y: isMobileMenuOpen ? 8 : 0,
            }}
            className="block w-5 h-0.5 bg-slate-400 rounded-full origin-center"
          />
          <motion.span
            animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
            className="block w-5 h-0.5 bg-slate-400 rounded-full"
          />
          <motion.span
            animate={{
              rotate: isMobileMenuOpen ? -45 : 0,
              y: isMobileMenuOpen ? -8 : 0,
            }}
            className="block w-5 h-0.5 bg-slate-400 rounded-full origin-center"
          />
        </button>
        {/* Mobile navigation panel. */}
        <AnimatePresence onExitComplete={completeMobileNavigation}>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute top-full left-0 right-0 bg-[#0d1428]/95 backdrop-blur-md border-b border-violet-600/20 overflow-hidden lg:hidden"
            >
              <div className="px-6 py-4 space-y-1">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={(event) =>
                      handleMobileNavigation(event, link.href)
                    }
                    aria-current={
                      activeSection === link.href.replace("#", "")
                        ? "page"
                        : undefined
                    }
                    className="font-display flex items-center gap-3 py-3 text-[15px] text-slate-300 hover:text-violet-400 transition-colors tracking-wide group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-600 group-hover:bg-emerald-400 transition-colors" />
                    {link.label}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
