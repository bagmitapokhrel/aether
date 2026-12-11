"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Container from "./Container";
import { scrollToHash } from "@/lib/scrollTo";

const links = [
  { label: "About", href: "/#about" },
  { label: "Selected work", href: "/#projects" },
  { label: "Toolkit", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    if (pathname === "/") {
      const sections = links.map((l) => document.querySelector(l.href.replace("/#", "#"))).filter(Boolean) as Element[];
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => { if (entry.isIntersecting) setActive(`/#${entry.target.id}`); });
      }, { rootMargin: "-30% 0px -60% 0px" });
      sections.forEach((s) => observer.observe(s));
      return () => { window.removeEventListener("scroll", onScroll); observer.disconnect(); };
    }
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  const handleClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    if (pathname === "/") scrollToHash(href);
    else { router.push("/"); setTimeout(() => scrollToHash(href), 300); }
  };

  return (
    <header className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${scrolled ? "border-b border-[var(--muted)]/20 bg-[var(--background)]/90 py-3 shadow-xs backdrop-blur-md" : "bg-transparent py-5"}`}>
      <Container>
        <div className="flex items-center justify-between">
          <a href="/#hero" onClick={(e) => handleClick(e, "/#hero")} className="font-sans text-xl font-bold tracking-[-0.06em] text-[var(--foreground)]">
            BAGMITA<span className="text-[var(--accent)]">.</span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex" onMouseLeave={() => setHovered(null)}>
            {links.map((link, i) => {
              const isActive = active === link.href;
              const isHovered = hovered === link.href;
              return (
                <a key={link.href} href={link.href} onClick={(e) => handleClick(e, link.href)} onMouseEnter={() => setHovered(link.href)} className="relative flex items-center gap-2 px-3 py-2 text-xs font-medium tracking-wide">
                  <span className="font-mono text-[9px] text-[var(--accent)]">0{i + 1}</span>
                  <span className={isActive ? "text-[var(--foreground)]" : "text-[var(--muted)] hover:text-[var(--foreground)]"}>{link.label}</span>
                  <AnimatePresence>{(isHovered || (isActive && !hovered)) && <motion.div layoutId="nav-underline" className="absolute bottom-0 left-3 right-3 h-px bg-[var(--accent)]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 400, damping: 35 }} />}</AnimatePresence>
                </a>
              );
            })}
            <a href="/#contact" onClick={(e) => handleClick(e, "/#contact")} className="ml-4 inline-flex items-center gap-2 bg-[var(--foreground)] px-4 py-2.5 text-xs font-semibold text-[var(--background)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--foreground)]">Let's talk <ArrowUpRight size={13} /></a>
          </nav>
          <button type="button" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? "Close Menu" : "Open Menu"} aria-expanded={isOpen} className="flex h-10 w-10 items-center justify-center border border-[var(--muted)]/25 text-[var(--foreground)] md:hidden">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden border-b border-[var(--muted)]/20 bg-[var(--background)] md:hidden">
            <Container><div className="flex flex-col gap-1 py-5">
              {links.map((link, i) => <a key={link.href} href={link.href} onClick={(e) => handleClick(e, link.href)} className="flex items-center gap-4 py-3 text-lg font-medium"><span className="font-mono text-xs text-[var(--accent)]">0{i + 1}</span>{link.label}</a>)}
              <a href="/#contact" onClick={(e) => handleClick(e, "/#contact")} className="mt-3 flex items-center justify-between bg-[var(--foreground)] px-4 py-3 text-sm font-semibold text-[var(--background)]">Let's talk <ArrowUpRight size={15} /></a>
            </div></Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}