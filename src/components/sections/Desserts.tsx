import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "../Reveal";

const desserts = [
  { name: "Burnt Honey Cheesecake", desc: "Whipped mascarpone, charred honey, sea salt." },
  { name: "Pistachio Mille-Feuille", desc: "Brown butter cream, candied citron, gold leaf." },
  { name: "Hazelnut Praline Tart", desc: "Single-origin chocolate, smoked praline, fleur de sel." },
];

export function Desserts() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section id="desserts" ref={ref} className="relative py-32 md:py-48 overflow-hidden">
      <motion.div style={{ y: bg }} className="absolute inset-0 -z-10">
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse at 20% 50%, oklch(0.74 0.13 60 / 0.18), transparent 60%)",
        }} />
      </motion.div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4 md:sticky md:top-32 self-start">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.4em] text-gold mb-6">— Premium Desserts</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-5xl md:text-6xl text-cream leading-[1.05]">
                Sweet, <span className="italic text-gradient-gold">slow,</span> serious.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-muted-foreground mt-6 leading-relaxed">
                Plated like still-lifes, paired by the chef. Made in micro-batches every morning.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-8 space-y-6">
            {desserts.map((d, i) => (
              <Reveal key={d.name} delay={i * 0.1} y={60}>
                <motion.div whileHover={{ x: 10 }} transition={{ type: "spring", stiffness: 200 }}
                  className="group relative glass rounded-3xl p-8 md:p-10 overflow-hidden">
                  <div className="absolute right-0 top-0 h-full w-1/2 opacity-30 group-hover:opacity-60 transition-opacity duration-700"
                    style={{ background: `radial-gradient(circle at 70% 50%, oklch(0.78 0.14 ${50 + i*15} / 0.5), transparent 60%)` }} />
                  <div className="relative flex items-center justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <span className="font-display text-sm text-gold/60">0{i+1}</span>
                        <div className="h-px flex-1 bg-border" />
                      </div>
                      <h3 className="font-display text-3xl md:text-4xl text-cream">{d.name}</h3>
                      <p className="text-muted-foreground mt-3 max-w-md">{d.desc}</p>
                    </div>
                    <div className="hidden md:block relative w-28 h-28 shrink-0">
                      <div className="absolute inset-0 rounded-full glass-strong animate-spin-slow" />
                      <div className="absolute inset-3 rounded-full"
                        style={{ background: `radial-gradient(circle at 30% 30%, oklch(0.82 0.13 80 / 0.8), oklch(0.32 0.05 40))` }} />
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
