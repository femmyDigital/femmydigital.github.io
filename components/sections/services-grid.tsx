"use client";

import { motion } from "framer-motion";
import { Service } from "@/lib/data/types";
import { ServiceCard } from "@/components/ui/service-card";

interface ServicesGridProps {
  services: Service[];
  title?: string;
  description?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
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

export function ServicesGrid({
  services,
  title = "Our Services",
  description = "Everything you need to build, launch, and scale your digital product.",
}: ServicesGridProps) {
  return (
    <section className="relative w-full px-5 py-20 sm:px-6 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mx-auto mb-10 max-w-2xl text-center sm:mb-12"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary sm:text-sm">
            What We Do
          </p>

          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          {description && (
            <p className="mx-auto max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
              {description}
            </p>
          )}
        </motion.div>

        {services.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
          >
            {services.map((service, idx) => (
              <motion.div key={service.id} variants={itemVariants}>
                <ServiceCard
                  service={service}
                  featured={
                    idx === services.length - 1 && services.length % 2 === 1
                  }
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <p className="text-center text-muted-foreground">
            Services will be listed here soon.
          </p>
        )}
      </div>
    </section>
  );
}
