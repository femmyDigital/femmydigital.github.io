"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface HeroSectionProps {
  heading: string;
  subheading?: string;
  description: string;
  ctas?: Array<{
    label: string;
    href: string;
    variant?: "primary" | "secondary";
  }>;
  badges?: string[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export function HeroSection({
  heading,
  subheading,
  description,
  ctas = [
    { label: "Get started", href: "/contact", variant: "primary" },
    { label: "Learn more", href: "/about", variant: "secondary" },
  ],
  badges = [],
}: HeroSectionProps) {
  return (
    <section className="relative isolate flex min-h-[85svh] w-full items-center overflow-hidden pt-24">
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.06] via-transparent to-background" />

        <div className="absolute left-1/2 top-0 h-[22rem] w-[22rem] -translate-x-1/2 rounded-full bg-primary/[0.10] blur-[100px] sm:h-[34rem] sm:w-[34rem]" />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto w-full max-w-5xl px-5 py-16 text-center sm:px-6 sm:py-24 lg:py-28"
      >
        {subheading && (
          <motion.p
            variants={itemVariants}
            className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:text-sm"
          >
            {subheading}
          </motion.p>
        )}

        {badges.length > 0 && (
          <motion.div
            variants={itemVariants}
            className="mb-8 flex flex-wrap justify-center gap-2"
          >
            {badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-foreground/10 bg-background/60 px-3.5 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm sm:text-sm"
              >
                {badge}
              </span>
            ))}
          </motion.div>
        )}

        <motion.h1
          variants={itemVariants}
          className="mx-auto mb-6 max-w-4xl text-balance text-4xl font-bold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-6xl"
        >
          {heading}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mx-auto mb-9 max-w-2xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8"
        >
          {description}
        </motion.p>

        {ctas.length > 0 && (
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
          >
            {ctas.map((cta) => (
              <Link
                key={`${cta.label}-${cta.href}`}
                href={cta.href}
                className={`inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                  cta.variant === "primary"
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/10 hover:-translate-y-0.5 hover:opacity-90"
                    : "border border-foreground/15 bg-background/40 text-foreground hover:border-primary/40 hover:bg-primary/[0.04]"
                }`}
              >
                {cta.label}
              </Link>
            ))}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
