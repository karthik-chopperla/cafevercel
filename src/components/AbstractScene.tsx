import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Pure-CSS/SVG abstract 3D scene: floating glass orbs, copper rings,
 * steam plumes and amber glow. No external 3D libs (perf-friendly).
 */
export function AbstractScene() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const rot = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.4]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Warm radial glow */}
      <div className="absolute inset-0" style={{ background: "var(--gradient-radial-warm)" }} />

      {/* Amber sun */}
      <motion.div
        style={{ y: y2, scale }}
        className="absolute top-[20%] right-[10%] h-[28rem] w-[28rem] rounded-full opacity-60 animate-pulse-glow"
      >
        <div className="absolute inset-0 rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, oklch(0.78 0.18 65 / 0.55), transparent 65%)" }} />
      </motion.div>

      {/* Copper ring */}
      <motion.div style={{ rotate: rot, y: y1 }}
        className="absolute top-[15%] left-[-8%] h-[36rem] w-[36rem] rounded-full border opacity-30"
        aria-hidden
      >
        <div className="absolute inset-0 rounded-full" style={{
          border: "1px solid oklch(0.74 0.13 60 / 0.5)",
          boxShadow: "inset 0 0 80px oklch(0.74 0.13 60 / 0.2)",
        }} />
        <div className="absolute inset-10 rounded-full" style={{
          border: "1px solid oklch(0.82 0.13 80 / 0.2)",
        }} />
      </motion.div>

      {/* Glass orbs */}
      <motion.div style={{ y: y1 }} className="absolute bottom-[18%] left-[12%] animate-float-slow">
        <div className="h-44 w-44 rounded-full glass-strong"
          style={{ boxShadow: "inset 30px -30px 60px oklch(0.74 0.13 60 / 0.25), 0 30px 60px -20px oklch(0 0 0 / 0.6)" }} />
      </motion.div>
      <motion.div style={{ y: y2 }} className="absolute top-[55%] right-[18%] animate-float-medium">
        <div className="h-28 w-28 rounded-full glass"
          style={{ boxShadow: "inset 20px -20px 40px oklch(0.82 0.13 80 / 0.3)" }} />
      </motion.div>

      {/* Coffee beans (abstract) */}
      <div className="absolute top-[30%] left-[40%] animate-float-medium">
        <div className="h-10 w-16 rounded-full rotate-45 opacity-60"
          style={{ background: "linear-gradient(135deg, oklch(0.32 0.05 40), oklch(0.18 0.03 35))" }} />
      </div>
      <div className="absolute bottom-[30%] right-[35%] animate-float-slow">
        <div className="h-8 w-12 rounded-full -rotate-12 opacity-50"
          style={{ background: "linear-gradient(135deg, oklch(0.38 0.06 45), oklch(0.20 0.03 35))" }} />
      </div>

      {/* Steam plumes */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-80">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i}
            className="absolute bottom-0 left-1/2 w-3 h-3 rounded-full bg-cream/30 blur-md animate-steam"
            style={{ left: `${30 + i * 12}%`, animationDelay: `${i * 0.6}s` }} />
        ))}
      </div>

      {/* Particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div key={i}
          className="absolute rounded-full bg-gold/40 animate-float-slow"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${6 + Math.random() * 8}s`,
            boxShadow: "0 0 8px oklch(0.82 0.13 80 / 0.8)",
          }}
        />
      ))}
    </div>
  );
}
