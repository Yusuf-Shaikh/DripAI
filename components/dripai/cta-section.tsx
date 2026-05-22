import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="relative mx-auto max-w-4xl px-4 py-20 sm:py-28">
      {/* Gradient border wrapper */}
      <div className="rounded-3xl bg-gradient-to-br from-fuchsia-500/40 via-purple-500/30 to-blue-500/40 p-px">
        {/* Inner opaque card */}
        <div className="rounded-3xl bg-background/80 px-6 py-12 text-center backdrop-blur-md sm:px-12 sm:py-16">
          <h2 className="text-balance text-3xl font-medium tracking-tight sm:text-4xl">
            Ready to remix{" "}
            <span className="bg-gradient-to-br from-fuchsia-300 via-purple-300 to-blue-300 bg-clip-text text-transparent">
              your style?
            </span>
          </h2>
          <p className="mt-4 text-neutral-400">
            Try DripAI free. No credit card required.
          </p>
          <div className="mt-8 flex justify-center">
            <Button
              size="lg"
              asChild
              className="h-11 rounded-full px-6 text-base"
            >
              <Link href="/sign-up">
                Start generating <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
