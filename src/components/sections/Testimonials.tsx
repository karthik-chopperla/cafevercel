import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "../Reveal";

const quotes = [
  { q: "An hour at Maison Noir undoes a week of city noise. The saffron latte is now a fixed habit.", a: "Léa M.", t: "Architect" },
  { q: "Every detail is composed — the ceramics, the music, the light. It feels like the coffee was made for you alone.", a: "James K.", t: "Editor" },
  { q: "The closest a cup of coffee has ever come to a meditation. Roast quality is staggering.", a: "Yuki T.", t: "Sommelier" },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((i + 1) % quotes.length);
  const prev = () => setI((i - 1 + quotes.length) % quotes.length);

  return (
    <section className="relative py-32 md:py-48">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-16">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.4em] text-gold mb-6">— In Their Words</p>
          </Reveal>
        </div>

        <div className="relative glass-strong rounded-[2.5rem] p-10 md:p-20 min-h-[24rem] flex items-center overflow-hidden">
          <div className="absolute -top-32 -left-32 h-64 w-64 rounded-full blur-3xl opacity-40"
            style={{ background: "radial-gradient(circle, oklch(0.78 0.18 65 / 0.6), transparent 70%)" }} />
          <div className="absolute -bottom-32 -right-32 h-64 w-64 rounded-full blur-3xl opacity-40"
            style={{ background: "radial-gradient(circle, oklch(0.74 0.13 60 / 0.5), transparent 70%)" }} />

          <span className="absolute top-8 left-10 font-display text-9xl text-gold/20 leading-none">"</span>

          <AnimatePresence mode="wait">
            <motion.blockquote key={i}
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full text-center">
              <p className="font-display text-2xl md:text-4xl text-cream leading-[1.3] italic">
                {quotes[i].q}
              </p>
              <footer className="mt-10">
                <div className="text-gradient-gold font-display text-lg">{quotes[i].a}</div>
                <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mt-1">{quotes[i].t}</div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-between">
          <button onClick={prev}
            className="group flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-gold transition-colors">
            <span className="block w-12 h-px bg-current transition-all group-hover:w-16" />
            Prev
          </button>
          <div className="flex gap-2">
            {quotes.map((_, idx) => (
              <button key={idx} onClick={() => setI(idx)}
                className={`h-1 rounded-full transition-all ${i === idx ? "w-10 bg-gold" : "w-4 bg-border"}`} />
            ))}
          </div>
          <button onClick={next}
            className="group flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-gold transition-colors">
            Next
            <span className="block w-12 h-px bg-current transition-all group-hover:w-16" />
          </button>
        </div>
      </div>
    </section>
  );
}
