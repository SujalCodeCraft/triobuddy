"use client";

import { motion } from "framer-motion";
import { ArrowRight, Cloud, Cpu, Link2, Smartphone } from "lucide-react";
import Link from "next/link";
import { HeroIllustration } from "@/components/sections/hero-illustration";

const tags = [
  { icon: Smartphone, label: "Web & Mobile" },
  { icon: Cloud, label: "Cloud & DevOps" },
  { icon: Cpu, label: "AI / ML" },
  { icon: Link2, label: "Blockchain" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 py-24 sm:py-28 lg:grid-cols-2 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium tracking-wide text-accent uppercase">
            IT Services &amp; Digital Solutions
          </span>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
            Building reliable software for{" "}
            <span className="text-gradient">ambitious businesses</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            TrioBuddy partners with startups and enterprises to design, engineer, and scale
            web, mobile, cloud, and AI-driven products — end to end.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              Start a Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              Explore Services
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {tags.map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/60 px-3 py-1.5 text-xs font-medium text-muted"
              >
                <Icon className="h-3.5 w-3.5 text-accent" />
                {label}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        >
          <HeroIllustration />
        </motion.div>
      </div>
    </section>
  );
}
