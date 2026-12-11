"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Container from "../layout/Container";

const facts = [
  ["01", "I ask better questions", "Before jumping to a solution, I want to understand the actual problem."],
  ["02", "I think in systems", "People, processes, data, and technology are connected. I enjoy seeing how."],
  ["03", "I learn by building", "Projects help me connect classroom concepts with practical decisions and trade-offs."],
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative max-w-sm">
            <div className="relative aspect-[4/5] overflow-hidden bg-[var(--accent-soft)]">
              <Image src="/photos/Bagmitaa-portrait.jpg" alt="Bagmita Pokhrel" fill className="object-cover grayscale" />
            </div>
            <p className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]"><span>The person behind the analysis</span><span>02</span></p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">A little context</p>
            <h2 className="mt-5 max-w-3xl font-sans text-4xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-6xl">
              Curiosity is my <span className="font-serif font-normal italic">competitive</span> advantage.
            </h2>
            <div className="mt-8 max-w-2xl space-y-5 text-base leading-8 text-[var(--muted)] sm:text-lg">
              <p>I'm studying Bachelor in Information Management (BIM), a field that sits at the intersection of business and technology. That intersection is where I want to build my career.</p>
              <p>I'm moving toward business analysis and business analytics: understanding needs, mapping processes, working with information, and using evidence to make decisions clearer. My development projects give me a practical view of how digital products are planned and built.</p>
              <p>I'm still learning, and I prefer showing the work over pretending I've mastered everything. The goal is to keep getting sharper — in how I think, communicate, analyse, and build.</p>
            </div>
          </div>
        </div>
        <div className="mt-20 border-t border-[var(--muted)]/25">
          {facts.map(([n, title, body]) => (
            <motion.div key={n} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid gap-3 border-b border-[var(--muted)]/25 py-7 sm:grid-cols-[70px_0.8fr_1.2fr] sm:items-baseline">
              <span className="font-mono text-xs text-[var(--accent)]">{n}</span>
              <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">{title}</h3>
              <p className="max-w-xl text-sm leading-6 text-[var(--muted)] sm:text-base">{body}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}