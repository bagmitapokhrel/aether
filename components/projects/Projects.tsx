"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Container from "../layout/Container";

const projects = [
  {
    number: "01", type: "Internship · E-commerce", title: "Better Home Interior",
    tagline: "A digital storefront and business management experience.",
    note: "Working on an interior-products e-commerce platform, including product catalogues, category structures, customer journeys, cart and checkout flows, and business-side management screens. The project has helped me think about how operational needs become product requirements.",
    lens: "Business processes · Product workflows · E-commerce",
    tech: "Astro, Vue, Tailwind CSS, Django, Django REST Framework",
    github: "https://github.com/skillmantracode/e-commerce",
  },
  {
    number: "02", type: "Academic project · B2C / B2B", title: "GymCart",
    tagline: "An e-commerce concept for fitness products and bulk buyers.",
    note: "Designed around two customer types: individual shoppers and gym owners purchasing in bulk. The project explores account types, bulk pricing, product discovery, cart and order flows — and how different customer needs shape one platform.",
    lens: "Customer segments · Pricing logic · User journeys",
    tech: "React, Node.js, Express, MySQL",
    github: "https://github.com/bagmitapokhrel/gym-cart",
  },
  {
    number: "03", type: "Personal project · Django", title: "E-commerce System",
    tagline: "A practical build of the core online shopping journey.",
    note: "Built a Django-based store with customer authentication, product browsing, cart management, checkout, cash on delivery, and eSewa payment flow. It gave me a hands-on view of the steps behind an online order.",
    lens: "Order lifecycle · Checkout · System thinking",
    tech: "Python, Django, SQLite, Bootstrap",
    github: "https://github.com/bagmitapokhrel/luniva-commerce",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[var(--foreground)] py-24 text-[var(--background)] sm:py-32">
      <Container>
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--background)]/20 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">Selected work / 03</p>
            <h2 className="mt-5 max-w-3xl font-sans text-4xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-6xl">Built with code.<br /><span className="font-serif font-normal italic">Understood through business.</span></h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-[var(--background)]/65">A few projects that shaped how I think about products, people, processes, and technology.</p>
        </div>
        <div className="divide-y divide-[var(--background)]/20">
          {projects.map((p, i) => (
            <motion.article key={p.number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55 }} className="grid gap-6 py-10 md:grid-cols-[70px_0.9fr_1.1fr] md:gap-10 md:py-14">
              <span className="font-mono text-xs text-[var(--accent)]">{p.number}</span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--background)]/50">{p.type}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{p.title}</h3>
                <p className="mt-3 text-base text-[var(--background)]/65">{p.tagline}</p>
              </div>
              <div>
                <p className="text-sm leading-7 text-[var(--background)]/75 sm:text-base">{p.note}</p>
                <p className="mt-5 font-mono text-[10px] uppercase leading-5 tracking-[0.13em] text-[var(--accent)]">{p.lens}</p>
                <p className="mt-3 text-xs leading-5 text-[var(--background)]/50">{p.tech}</p>
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 border-b border-[var(--accent)] pb-1 text-sm transition-colors hover:text-[var(--accent)]"><FaGithub /> View source <ArrowUpRight size={14} /></a>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}