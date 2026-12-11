"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Container from "../layout/Container";

export default function Contact() {
  return (
    <section id="contact" className="bg-[var(--accent)] py-24 text-[var(--background)] sm:py-32">
      <Container>
        <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--background)]/65">Open to conversations / 05</p>
            <h2 className="mt-6 text-5xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-7xl">Good ideas start with a <span className="font-serif font-normal italic">conversation.</span></h2>
            <p className="mt-7 max-w-xl text-base leading-7 text-[var(--background)]/80">Interested in business analysis, data, digital products, or meaningful collaboration? I'd be glad to connect, learn, and exchange ideas.</p>
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <a href="https://linkedin.com/in/bagmitapokhrel" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 border-b border-[var(--background)]/60 pb-2 text-sm hover:border-[var(--background)]"><FaLinkedin /> Connect on LinkedIn <ArrowUpRight size={15} /></a>
            <a href="https://github.com/bagmitapokhrel" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 border-b border-[var(--background)]/60 pb-2 text-sm hover:border-[var(--background)]"><FaGithub /> Explore GitHub <ArrowUpRight size={15} /></a>
          </div>
        </motion.div>
        <div className="mt-20 flex flex-col justify-between gap-3 border-t border-[var(--background)]/30 pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--background)]/65 sm:flex-row"><span>Based in Nepal · Thinking globally</span><span>Business / Data / Technology</span></div>
      </Container>
    </section>
  );
}