import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "../Reveal";

const categories = {
  Coffee: [
    { name: "Single-Origin Pour Over", price: "09", note: "Rotating selection" },
    { name: "Aged Cold Brew", price: "08", note: "72-hour steep" },
    { name: "Espresso Tonic", price: "10", note: "House tonic, citrus oils" },
    { name: "Chocolate Cremoso", price: "11", note: "Cacao 80%, whipped milk" },
  ],
  Tea: [
    { name: "Hojicha Latte", price: "08", note: "Roasted green tea" },
    { name: "Pearl Jasmine", price: "07", note: "Hand-rolled, Fujian" },
    { name: "Earl Grey Royale", price: "09", note: "Bergamot, vanilla cream" },
  ],
  Bites: [
    { name: "Tartine of the Day", price: "14", note: "Cultured butter, sourdough" },
    { name: "Saffron Croissant", price: "06", note: "Laminated, glazed honey" },
    { name: "Black Sesame Brioche", price: "07", note: "Warm, salted caramel" },
  ],
};

type Cat = keyof typeof categories;

export function Menu() {
  const [tab, setTab] = useState<Cat>("Coffee");

  return (
    <section id="menu" className="relative py-32 md:py-48">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.4em] text-gold mb-6">— Interactive Menu</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-5xl md:text-7xl text-cream">
              Compose your <span className="italic text-gradient-gold">ritual.</span>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="flex justify-center mb-12">
            <div className="glass rounded-full p-1.5 flex gap-1">
              {(Object.keys(categories) as Cat[]).map((c) => (
                <button key={c} onClick={() => setTab(c)}
                  className={`relative px-7 py-2.5 text-xs uppercase tracking-[0.25em] rounded-full transition-colors ${
                    tab === c ? "text-primary-foreground" : "text-muted-foreground hover:text-cream"
                  }`}>
                  {tab === c && (
                    <motion.div layoutId="menu-pill" className="absolute inset-0 rounded-full"
                      style={{ background: "var(--gradient-copper)" }}
                      transition={{ type: "spring", stiffness: 300, damping: 30 }} />
                  )}
                  <span className="relative z-10">{c}</span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div key={tab}
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong rounded-3xl p-8 md:p-14 divide-y divide-border/60">
            {categories[tab].map((item, i) => (
              <motion.div key={item.name}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-baseline gap-6 py-6 group cursor-pointer">
                <div className="flex-1">
                  <h3 className="font-display text-2xl md:text-3xl text-cream group-hover:text-gradient-gold transition-all">
                    {item.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.note}</p>
                </div>
                <div className="flex-1 hidden md:block">
                  <div className="border-b border-dashed border-border" />
                </div>
                <div className="font-display text-2xl md:text-3xl text-gradient-gold">${item.price}</div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
