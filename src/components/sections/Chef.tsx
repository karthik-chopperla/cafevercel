import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "../Reveal";

export function Chef() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section ref={ref} className="relative py-32 md:py-48 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Portrait abstract */}
        <motion.div style={{ y }} className="relative aspect-[3/4] order-2 md:order-1">
          <div className="absolute inset-0 rounded-[3rem] overflow-hidden glass-strong glow-amber">
            <div className="absolute inset-0" style={{
              background: `
                radial-gradient(circle at 50% 30%, oklch(0.82 0.13 80 / 0.5), transparent 50%),
                radial-gradient(circle at 30% 80%, oklch(0.74 0.13 60 / 0.6), transparent 60%),
                linear-gradient(180deg, oklch(0.22 0.03 40), oklch(0.12 0.01 40))
              `,
            }} />
            <div className="absolute inset-0 shimmer opacity-30" />
            {/* "Silhouette" */}
            <svg className="absolute inset-x-0 bottom-0 w-full opacity-40" viewBox="0 0 200 300" fill="none">
              <ellipse cx="100" cy="60" rx="28" ry="32" fill="url(#g)" />
              <path d="M40 300 C 40 180, 160 180, 160 300 Z" fill="url(#g)" />
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.18 0.025 40)" />
                  <stop offset="100%" stopColor="oklch(0.10 0.01 40)" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          {/* badges */}
          <div className="absolute -top-6 -right-6 glass-strong rounded-full px-5 py-3 text-xs uppercase tracking-[0.3em] text-gold">
            Chef's Spotlight
          </div>
        </motion.div>

        <div className="order-1 md:order-2">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.4em] text-gold mb-6">— Atelier 02</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl md:text-7xl text-cream leading-[1.05]">
              Élise <span className="italic text-gradient-gold">Marchand.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-muted-foreground mt-8 leading-relaxed text-lg">
              Trained between Lyon and Tokyo, Élise treats coffee like wine: terroir,
              vintage, and the patience of a winter morning. This week's spotlight pairs
              a Geisha pour-over with smoked hazelnut financier — served only at the bar,
              only before noon.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex items-center gap-6">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Available all week</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
