"use client";

import { motion } from "framer-motion";

const navLinks = [
  { label: "Work", href: "#ventures" },
  { label: "Writing", href: "#thinking" },
  { label: "Contact", href: "#contact" },
];

const stats = [
  "$2.5M+ Closed & Generated",
  "1.2M+ Views in 22 Days",
  "3 Ventures. 1 Principle.",
];

const headlineLines = ["Building Systems,", "Communities & Institutions"];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-bg px-6 pt-8 pb-10 sm:px-10 lg:px-16">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(closest-side, rgba(37,99,235,0.06), transparent)",
        }}
      />

      <nav className="relative z-10 flex items-center justify-between">
        <span className="text-sm tracking-[0.15em] text-muted">AV</span>
        <ul className="flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm text-muted transition-colors duration-300 hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="label-text mb-6 text-accent"
        >
          SYSTEMS ARCHITECT · FOUNDER · INSTITUTION BUILDER
        </motion.p>

        <h1 className="font-serif text-[clamp(48px,7vw,96px)] leading-[1.05] text-ink">
          {headlineLines.map((line, i) => (
            <motion.span
              key={line}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="block"
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 text-lg text-muted"
        >
          Designed to compound across generations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex flex-col items-center gap-5 sm:flex-row"
        >
          <a
            href="#ventures"
            className="group rounded-full border border-ink px-7 py-3 text-sm text-ink transition-colors duration-300 hover:bg-ink hover:text-bg"
          >
            Explore My Work
          </a>
          <a
            href="#contact"
            className="group flex items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-ink"
          >
            Apply to Work Together
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="relative z-10"
      >
        <div className="mx-auto h-px w-full max-w-5xl bg-rule" />
        <div className="mx-auto mt-8 flex max-w-5xl flex-col items-center justify-center gap-4 sm:flex-row sm:gap-10">
          {stats.map((stat) => (
            <span key={stat} className="label-text text-muted">
              {stat}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
