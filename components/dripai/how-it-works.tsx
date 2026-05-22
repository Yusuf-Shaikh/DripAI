"use client";

import { motion, type Variants } from "motion/react";
import { Sparkles, Upload, Wand2 } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload your photo",
    description:
      "Drop a portrait or selfie. We support JPG, PNG, and HEIC up to 10MB.",
  },
  {
    number: "02",
    icon: Wand2,
    title: "Pick a vibe",
    description:
      'Type a style — "cyberpunk Tokyo," "old money," "cinematic 35mm." Anything goes.',
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Get your portrait",
    description:
      "Your AI-styled image is ready in seconds. Save it, share it, or generate another.",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-medium tracking-tight sm:text-4xl">
          Three steps. Sixty seconds.
        </h2>
        <p className="mt-4 text-neutral-400">
          From upload to download — DripAI does the heavy lifting.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ show: { transition: { staggerChildren: 0.15 } } }}
        className="mt-14 grid gap-6 md:grid-cols-3"
      >
        {steps.map((step) => (
          <motion.div
            key={step.number}
            variants={fadeUp}
            className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-neutral-500">
                {step.number}
              </span>
              <step.icon className="size-4 text-fuchsia-300" />
            </div>
            <h3 className="mt-4 text-lg font-medium">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-400">
              {step.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
