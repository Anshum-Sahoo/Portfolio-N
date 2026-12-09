"use client";

import { useState, useEffect, type MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { personalInfo } from "@/data/portfolio";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    document.body.style.overflow = "";
    setIsOpen(false);
  };

  const handleSectionLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    handleLinkClick();
    window.history.pushState(null, "", href);
    window.setTimeout(() => {
      document.querySelector(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }, 250);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 bg-[#111110] ${
        scrolled || isOpen ? "border-b border-[#f1eee8]/10" : "border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-[var(--page-gutter)]">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Brand Logo / Name */}
          <Link
            href="/"
            className="group flex items-center gap-2 font-display text-sm sm:text-base font-bold tracking-tight text-[#f1eee8] hover:text-[#d8ff63] focus-visible:text-[#d8ff63] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8ff63]/60"
          >
            <span>{personalInfo.name}</span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-sans text-xs sm:text-sm font-medium text-[#f1eee8]/80 hover:text-[#d8ff63] focus-visible:text-[#d8ff63] transition-colors duration-200 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8ff63]/60"
              >
                {link.label}
              </a>
            ))}

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-sans text-xs sm:text-sm font-medium px-3 py-1.5 border border-[#f1eee8]/15 hover:border-[#d8ff63] text-[#f1eee8] hover:text-[#d8ff63] focus-visible:text-[#d8ff63] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8ff63]/60"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            {personalInfo.linkedin && (
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-sans text-xs sm:text-sm font-medium px-3 py-1.5 border border-[#f1eee8]/15 hover:border-[#d8ff63] text-[#f1eee8] hover:text-[#d8ff63] focus-visible:text-[#d8ff63] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8ff63]/60"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 text-brand-light-gray hover:text-brand-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-white/40"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer / Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden border-t border-brand-white/10 bg-brand-navy-dark/98 backdrop-blur-xl overflow-hidden shadow-2xl"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto px-5 py-6 space-y-1"
            >
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-brand-gray/50 px-3 mb-2">
                Navigation
              </span>

              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(event) => handleSectionLinkClick(event, link.href)}
                  className="flex items-center justify-between min-h-[48px] px-3 py-3 font-sans text-base tracking-wide text-brand-light-gray hover:text-brand-white hover:bg-brand-white/5 rounded-none transition-colors border-l-2 border-transparent hover:border-brand-white active:bg-brand-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-white/40"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-brand-gray/40">→</span>
                </a>
              ))}

              <div className="pt-4 mt-4 border-t border-brand-white/10 space-y-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleLinkClick}
                  className="flex items-center justify-between min-h-[48px] px-3 py-3 border border-brand-white/10 hover:border-brand-white/30 text-brand-white font-mono text-xs uppercase tracking-wider transition-colors hover:bg-brand-white/5"
                >
                  <span>GitHub Profile</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                {personalInfo.linkedin && (
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleLinkClick}
                    className="flex items-center justify-between min-h-[48px] px-3 py-3 border border-brand-white/10 hover:border-brand-white/30 text-brand-white font-mono text-xs uppercase tracking-wider transition-colors hover:bg-brand-white/5"
                  >
                    <span>LinkedIn Profile</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                <a
                  href={`mailto:${personalInfo.email}`}
                  onClick={handleLinkClick}
                  className="flex items-center justify-center min-h-[48px] px-3 py-3 bg-brand-white text-brand-navy font-sans text-xs uppercase tracking-wider font-semibold transition-colors hover:bg-brand-light-gray"
                >
                  <span>Contact Me</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
