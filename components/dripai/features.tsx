"use client";

import { motion, type Variants } from "motion/react";
import { Layers, Sparkles, Wand2 } from "lucide-react";

const features = [
  {
    icon: Wand2,
    title: "Any aesthetic, on demand",
    description:
      "Old money, cyberpunk Tokyo, cinematic 35mm — describe a vibe in plain English and watch your photo transform.",
  },
  {
    icon: Sparkles,
    title: "Studio-quality results",
    description:
      "Powered by frontier image models that preserve your face while restyling everything around it.",
  },
  {
    icon: Layers,
    title: "Your private library",
    description:
      "Every generation is saved to your account. Browse, download, and remix anytime.",
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Features() {
  return (
    <section
      id="features"
      className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance text-3xl font-medium tracking-tight sm:text-4xl">
          Built to make you look{" "}
          <span className="bg-gradient-to-br from-fuchsia-300 via-purple-300 to-blue-300 bg-clip-text text-transparent">
            unreasonably good
          </span>
          .
        </h2>
        <p className="mt-4 text-neutral-400">
          One photo. One prompt. Every aesthetic at your fingertips.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {features.map((f) => (
          <motion.div
            key={f.title}
            variants={fadeUp}
            className="group relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-blue-500/20 ring-1 ring-white/10">
              <f.icon className="size-5 text-fuchsia-300" />
            </div>
            <h3 className="mt-4 text-lg font-medium">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-400">
              {f.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
