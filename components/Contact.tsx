'use client';

import { motion } from 'framer-motion';
import { Download, Github, Linkedin, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-[1240px] px-[6vw] pb-24 pt-24 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="cosmic-card relative mx-auto max-w-[920px] overflow-hidden rounded-[20px] px-6 py-14 sm:px-12 sm:py-16"
      >
        {/* Subtle Warm Horizon Rim Light */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,168,85,0.18),transparent_70%)]"
        />

        <div className="relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/[0.06] px-4 py-1.5 font-mono text-[11px] tracking-[0.12em] text-gold-soft uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_#E8A855] animate-status-ping" />
            Availability: Open
          </div>

          <h2 className="mt-6 font-display text-[clamp(34px,5.6vw,64px)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
            Let&apos;s build something
            <br />
            <span className="font-medium italic text-gold-soft">worth trusting.</span>
          </h2>

          <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.7] text-muted">
            Open to software engineering internships and full-time roles across backend, full-stack,
            AI engineering, and privacy-first web systems.
          </p>

          <div className="mt-9 flex w-full flex-wrap items-center justify-center gap-3 sm:w-auto">
            <a
              href="mailto:anggasspm@gmail.com"
              data-hover
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-gold px-6 font-mono text-xs font-semibold tracking-[0.04em] text-[#090A0D] transition-all hover:bg-gold-soft active:scale-[0.98] sm:w-auto"
            >
              <Mail className="h-4 w-4" />
              anggasspm@gmail.com
            </a>

            <a
              href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/CV_Anggas.pdf`}
              download="CV_Anggas_FullStackDev.pdf"
              data-hover
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[rgba(255,244,224,0.16)] bg-[rgba(255,244,224,0.03)] px-5 font-mono text-xs text-ink transition-colors hover:border-gold/50 hover:text-gold-soft sm:w-auto"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>

            <a
              href="https://www.linkedin.com/in/anggasspm"
              target="_blank"
              rel="noreferrer"
              data-hover
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[rgba(255,244,224,0.16)] bg-[rgba(255,244,224,0.03)] px-5 font-mono text-xs text-ink transition-colors hover:border-gold/50 hover:text-gold-soft sm:w-auto"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>

            <a
              href="https://github.com/anggasspm"
              target="_blank"
              rel="noreferrer"
              data-hover
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[rgba(255,244,224,0.16)] bg-[rgba(255,244,224,0.03)] px-5 font-mono text-xs text-ink transition-colors hover:border-gold/50 hover:text-gold-soft sm:w-auto"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
