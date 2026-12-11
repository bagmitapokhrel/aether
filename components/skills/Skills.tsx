"use client";

import { motion } from "framer-motion";
import Container from "../layout/Container";

const groups = [
  { id: "01", category: "Business & analysis", note: "The direction I'm developing", tools: ["Requirements thinking", "Process understanding", "Customer journeys", "Problem solving", "Documentation"] },
  { id: "02", category: "Data & BI", note: "Growing my analytical toolkit", tools: ["Power BI · learning", "Excel", "SQL · learning", "Data visualisation", "Analytical thinking"] },
  { id: "03", category: "Technology", note: "Hands-on project experience", tools: ["Python / Django", "React / Next.js", "Astro / Vue", "MySQL / SQLite", "Git & GitHub"] },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <Container>
        <div className="grid gap-8 border-b border-[var(--muted)]/25 pb-10 md:grid-cols-[1fr_0.7fr] md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">The toolkit / 04</p>
            <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.03] tracking-[-0.055em] sm:text-6xl">Three lenses.<br /><span className="font-serif font-normal italic">One way of thinking.</span></h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[var(--muted)] sm:text-base">A transparent snapshot of what I use, what I understand, and what I'm actively learning. No made-up skill percentages.</p>
        </div>
        <div className="grid gap-10 pt-10 md:grid-cols-3 md:gap-8">
          {groups.map((g) => (
            <motion.div key={g.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="border-t-2 border-[var(--foreground)] pt-5">
              <div className="flex items-center justify-between"><span className="font-mono text-xs text-[var(--accent)]">{g.id}</span><span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[var(--muted)]">{g.note}</span></div>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight">{g.category}</h3>
              <ul className="mt-6 divide-y divide-[var(--muted)]/20">
                {g.tools.map((tool) => <li key={tool} className="py-3 text-sm text-[var(--muted)]">{tool}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}