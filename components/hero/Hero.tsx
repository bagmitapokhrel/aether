"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Button from "../ui/Button";
import Container from "../layout/Container";

export default function Hero() {
  return (
    <section id="hero" className="relative flex min-h-[92svh] items-center overflow-hidden pt-28 pb-20">
      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
            <p className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[var(--muted)]">
              <span className="h-px w-8 bg-[var(--accent)]" /> Information Management · Nepal
            </p>
            <h1 className="max-w-5xl font-sans text-[clamp(3.5rem,9vw,8.8rem)] font-semibold leading-[0.88] tracking-[-0.075em] text-[var(--foreground)]">
              BUSINESS<br />MAKES SENSE<span className="text-[var(--accent)]">.</span><br />
              <span className="font-serif font-normal italic tracking-[-0.065em]">I find the why.</span>
            </h1>
            <div className="mt-10 grid gap-8 border-t border-[var(--muted)]/25 pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
              <p className="max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
                I'm Bagmita — an Information Management student exploring business analysis, data, and technology. I like understanding how things work, spotting what could work better, and turning questions into clearer decisions.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href="/#projects">Explore my work</Button>
                <Button href="/#contact" variant="outline">Let's talk</Button>
              </div>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative mx-auto w-full max-w-[340px] lg:mb-2 lg:mr-0">
            <div className="absolute -right-4 -top-4 z-10 bg-[var(--accent)] px-4 py-3 font-mono text-[10px] uppercase leading-4 tracking-[0.16em] text-[var(--background)]">Curious by nature<br />Analytical by choice</div>
            <div className="relative aspect-[4/5] overflow-hidden border border-[var(--foreground)]/15 bg-[var(--accent-soft)]">
              <Image src="/photos/bagmita-hero.jpg" alt="Bagmita Pokhrel" fill className="object-cover" priority />
            </div>
            <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
              <span>Bagmita Pokhrel</span><span>01 / 04</span>
            </div>
          </motion.div>
        </div>
      </Container>
      <span aria-hidden="true" className="pointer-events-none absolute bottom-8 right-8 hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)] [writing-mode:vertical-rl] lg:block">Business / Data / Technology</span>
    </section>
  );
}