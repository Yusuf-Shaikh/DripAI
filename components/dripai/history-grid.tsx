"use client";

import { motion, type Variants } from "motion/react";

import { GenerationCard } from "@/components/dripai/generation-card";
import type { Generation } from "@/lib/generations";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export function HistoryGrid({ generations }: { generations: Generation[] }) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.06 } } }}
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {generations.map((g) => (
        <motion.div key={g.id} variants={fadeUp}>
          <GenerationCard generation={g} />
        </motion.div>
      ))}
    </motion.div>
  );
}
