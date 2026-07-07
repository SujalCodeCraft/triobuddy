"use client";

import { motion } from "framer-motion";
import { Cloud, Code2, ShieldCheck, Sparkles } from "lucide-react";

const floatingBadges = [
  { icon: Code2, className: "left-[-14px] top-10", delay: 0 },
  { icon: Cloud, className: "right-[-16px] top-1/3", delay: 0.6 },
  { icon: ShieldCheck, className: "left-[-10px] bottom-16", delay: 1.2 },
  { icon: Sparkles, className: "right-[-10px] bottom-4", delay: 1.8 },
];

export function HeroIllustration() {
  return (
    <div className="relative mx-auto aspect-4/3 w-full max-w-md">
      <div className="absolute inset-0 -z-10 rounded-full bg-accent/25 blur-3xl" />

      <div className="relative h-full w-full rounded-3xl border border-border bg-surface/90 p-5 shadow-2xl shadow-black/5 backdrop-blur">
        <svg
          viewBox="0 0 400 300"
          fill="none"
          className="h-full w-full text-foreground"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="0.5" y="0.5" width="399" height="299" rx="16" className="fill-surface-muted stroke-border" />

          <circle cx="24" cy="24" r="5" className="fill-red-400/70" />
          <circle cx="42" cy="24" r="5" className="fill-amber-400/70" />
          <circle cx="60" cy="24" r="5" className="fill-emerald-400/70" />

          <rect x="24" y="52" width="150" height="10" rx="5" className="fill-muted/40" />
          <rect x="24" y="70" width="100" height="8" rx="4" className="fill-muted/25" />

          <rect x="24" y="100" width="352" height="1" className="fill-border" />

          <rect x="24" y="120" width="80" height="150" rx="10" className="fill-accent-soft stroke-accent/30" />
          <rect x="40" y="220" width="14" height="40" rx="3" className="fill-accent/70" />
          <rect x="62" y="195" width="14" height="65" rx="3" className="fill-accent/50" />
          <rect x="84" y="170" width="14" height="90" rx="3" className="fill-accent/30" />

          <rect x="116" y="120" width="260" height="150" rx="10" className="fill-surface stroke-border" />
          <polyline
            points="130,220 170,190 205,210 240,150 275,175 310,130 345,160"
            className="stroke-accent"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[
            [130, 220],
            [170, 190],
            [205, 210],
            [240, 150],
            [275, 175],
            [310, 130],
            [345, 160],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" className="fill-accent" />
          ))}
        </svg>
      </div>

      {floatingBadges.map(({ icon: Icon, className, delay }) => (
        <motion.div
          key={className}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, delay, ease: "easeInOut" }}
          className={`absolute flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface text-accent shadow-lg ${className}`}
        >
          <Icon className="h-5 w-5" />
        </motion.div>
      ))}
    </div>
  );
}
