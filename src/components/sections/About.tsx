import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal, RevealText } from "../Reveal";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section id="about" ref={ref} className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 -z-10" style={{
        background: "radial-gradient(ellipse at 80% 20%, oklch(0.32 0.08 55 / 0.3), transparent 60%)",
      }} />
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-20 items-center">
        <div>
          <Reveal>
            <p className="text-xs uppercase tracking-[0.4em] text-gold mb-6">— The Experience</p>
          </Reveal>
          <h2 className="font-display text-5xl md:text-7xl leading-[1.05] text-cream mb-8">
            <RevealText text="A sanctuary for the" />
            <br />
            <span className="italic text-gradient-gold">
              <RevealText text="quietly curious." />
            </span>
          </h2>
          <Reveal delay={0.2}>
            <p className="text-muted-foreground leading-relaxed text-lg max-w-md">
              Maison Noir is a slow-built ritual. Single-origin beans roasted in-house, ceramics
              thrown by hand, and a room sculpted from warm shadow. Every cup is a quiet act
              of intention.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              { n: "12", l: "Roasts daily" },
              { n: "06", l: "Single origins" },
              { n: "∞", l: "Conversations" },
            ].map((s, i) => (
              <Reveal key={s.l} delay={0.3 + i * 0.1}>
                <div className="border-l border-border pl-4">
                  <div className="font-display text-4xl text-gradient-gold">{s.n}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground mt-2">{s.l}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Visual */}
        <motion.div style={{ y }} className="relative aspect-square">
          <motion.div style={{ rotate }}
            className="absolute inset-0 rounded-full border border-gold/30" />
          <motion.div style={{ rotate: useTransform(scrollYProgress, [0, 1], [0, -90]) }}
            className="absolute inset-12 rounded-full border border-copper/40" />
          <div className="absolute inset-24 rounded-full glass-strong glow-amber overflow-hidden">
            <div className="absolute inset-0" style={{
              background: "radial-gradient(circle at 30% 30%, oklch(0.82 0.13 80 / 0.6), transparent 60%), radial-gradient(circle at 70% 80%, oklch(0.32 0.05 40 / 0.8), transparent 60%)",
            }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display italic text-5xl text-cream/90">est.</span>
            </div>
          </div>
          {/* Floating beans */}
          <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-4 right-10 h-8 w-12 rounded-full rotate-45"
            style={{ background: "linear-gradient(135deg, oklch(0.38 0.06 45), oklch(0.18 0.03 35))" }} />
          <motion.div animate={{ y: [0, 20, 0] }} transition={{ duration: 7, repeat: Infinity }}
            className="absolute bottom-10 left-4 h-6 w-10 rounded-full -rotate-12 opacity-70"
            style={{ background: "linear-gradient(135deg, oklch(0.42 0.07 50), oklch(0.20 0.03 35))" }} />
        </motion.div>
      </div>
    </section>
  );
}
