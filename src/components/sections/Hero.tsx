import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { AbstractScene } from "../AbstractScene";
import { MagneticButton } from "../MagneticButton";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="hero" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AbstractScene />

      <motion.div style={{ y: titleY, opacity: titleOpacity }}
        className="relative z-10 text-center px-6 max-w-5xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
          className="text-xs uppercase tracking-[0.5em] text-gold mb-8">
          ∙ Est. MMXXV — Atelier of Coffee ∙
        </motion.p>

        <h1 className="font-display text-6xl md:text-8xl lg:text-[10rem] leading-[0.95] text-cream">
          {"Brewed Beyond".split(" ").map((w, i) => (
            <motion.span key={i} initial={{ opacity: 0, y: 80, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
              transition={{ duration: 1.4, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mr-6">
              {w}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0, y: 80, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0)" }}
            transition={{ duration: 1.4, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block italic text-gradient-gold">
            Ordinary.
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 1.1 }}
          className="mt-10 max-w-xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed">
          A luxury cafe experience crafted with passion, atmosphere,
          and unforgettable flavors.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 1.3 }}
          className="mt-12 flex flex-col sm:flex-row gap-5 justify-center items-center">
          <MagneticButton onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}>
            Explore Menu
          </MagneticButton>
          <MagneticButton variant="ghost"
            onClick={() => document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" })}>
            Reserve Table
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3">
        <span className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground">Scroll</span>
        <div className="relative w-px h-16 bg-border overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 h-1/2 bg-gradient-to-b from-transparent to-gold" />
        </div>
      </motion.div>
    </section>
  );
}
