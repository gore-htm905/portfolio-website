"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Icons } from "@/components/ui/Icons";
import { PORTFOLIO_DATA } from "@/data/portfolioData";

const items = [
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["journey", "Journey"],
  ["contact", "Contact"],
] as const;

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 12);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });

    const targets = ["home", ...items.map(([id]) => id)]
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-38% 0px -54% 0px", threshold: 0 });
    targets.forEach((target) => observer.observe(target));

    return () => {
      window.removeEventListener("scroll", updateScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <nav className="nav-shell container" aria-label="Primary navigation">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Vedant Gore, home">
            <span className="brand-mark">VG</span><span className="brand-dot">.</span>
          </a>

          <div className={`nav-links ${menuOpen ? "is-open" : ""}`} id="primary-menu">
            {items.map(([id, label]) => (
              <a key={id} className={active === id ? "active" : ""} href={`#${id}`} onClick={closeMenu}>
                {label}
              </a>
            ))}
            <div className="mobile-socials">
              <a href={PORTFOLIO_DATA.personalInfo.socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icons.Github size={18} /></a>
              <a href={PORTFOLIO_DATA.personalInfo.socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icons.Linkedin size={18} /></a>
              <a href={PORTFOLIO_DATA.personalInfo.socialLinks.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Icons.LeetCode className="w-[18px] h-[18px]" /></a>
              <a href={PORTFOLIO_DATA.personalInfo.socialLinks.geeksforgeeks} target="_blank" rel="noreferrer" aria-label="GeeksforGeeks"><Icons.GeeksForGeeks className="w-[18px] h-[18px]" /></a>
            </div>
            <a className="button button-primary mobile-cta" href="#contact" onClick={closeMenu}>Let&apos;s connect <ArrowUpRight size={17} /></a>
          </div>

          <div className="nav-right">
            <a className="nav-social" href={PORTFOLIO_DATA.personalInfo.socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icons.Github size={18} /></a>
            <a className="nav-social" href={PORTFOLIO_DATA.personalInfo.socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icons.Linkedin size={18} /></a>
            <a className="nav-social" href={PORTFOLIO_DATA.personalInfo.socialLinks.leetcode} target="_blank" rel="noreferrer" aria-label="LeetCode"><Icons.LeetCode className="w-[18px] h-[18px]" /></a>
            <a className="nav-social" href={PORTFOLIO_DATA.personalInfo.socialLinks.geeksforgeeks} target="_blank" rel="noreferrer" aria-label="GeeksforGeeks"><Icons.GeeksForGeeks className="w-[18px] h-[18px]" /></a>
            <a className="button button-primary nav-cta" href="#contact">Let&apos;s connect <ArrowUpRight size={17} /></a>
            <button
              className="menu-toggle"
              type="button"
              aria-controls="primary-menu"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={menuOpen ? "close" : "open"} initial={reduceMotion ? false : { rotate: -45, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 45, opacity: 0 }} transition={{ duration: 0.16 }}>
                  {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
