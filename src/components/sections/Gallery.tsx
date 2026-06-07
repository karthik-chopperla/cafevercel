import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "../Reveal";

const tiles = [
  { h: "lg:row-span-2", g: "linear-gradient(135deg, oklch(0.32 0.06 45), oklch(0.18 0.03 35)), radial-gradient(circle at 30% 30%, oklch(0.78 0.18 65 / 0.6), transparent 60%)", label: "The Roastery" },
  { h: "", g: "linear-gradient(135deg, oklch(0.22 0.03 40), oklch(0.14 0.01 40))", label: "Morning Light" },
  { h: "", g: "radial-gradient(circle at 70% 30%, oklch(0.82 0.13 80 / 0.5), oklch(0.18 0.03 40))", label: "Single Origin" },
  { h: "lg:col-span-2", g: "linear-gradient(120deg, oklch(0.20 0.03 40), oklch(0.32 0.08 55))", label: "The Bar" },
  { h: "", g: "radial-gradient(circle at 30% 70%, oklch(0.74 0.13 60 / 0.7), oklch(0.16 0.02 40))", label: "Ceramic Atelier" },
  { h: "", g: "linear-gradient(180deg, oklch(0.28 0.05 50), oklch(0.12 0.01 40))", label: "Late Hours" },
];

export function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="gallery" ref={ref} className="relative py-32 md:py-48 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div style={{ x }} className="flex items-end justify-between mb-16">
          <div>
            <Reveal>
              <p className="text-xs uppercase tracking-[0.4em] text-gold mb-6">— Atmosphere</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-5xl md:text-7xl text-cream">
                A room <span className="italic text-gradient-gold">in low light.</span>
              </h2>
            </Reveal>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 auto-rows-[18rem] gap-5">
          {tiles.map((t, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative rounded-3xl overflow-hidden h-full ${t.h}`}
                style={{ background: t.g }}>
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-30 transition-opacity duration-700" />
                <div className="absolute inset-0 border border-cream/10 rounded-3xl" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <span className="font-display text-xl text-cream">{t.label}</span>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-cream/60">0{i+1}</span>
                </div>
                {/* floating particle */}
                <div className="absolute top-6 right-6 h-2 w-2 rounded-full bg-gold animate-pulse-glow" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
