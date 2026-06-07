import { motion } from "framer-motion";
import { Reveal } from "../Reveal";

const drinks = [
  { name: "Velour Espresso", note: "Ethiopia Yirgacheffe", desc: "Stone fruit, cocoa nib, lingering bergamot.", price: "07", hue: "60" },
  { name: "Midnight Cortado", note: "Brazil Sertão", desc: "Brown butter, dark caramel, velvet finish.", price: "08", hue: "45" },
  { name: "Saffron Latte", note: "Signature", desc: "Steamed oat, saffron honey, gold leaf.", price: "11", hue: "75" },
  { name: "Smoked Mocha", note: "House blend", desc: "Cacao 72%, smoked sea salt, vanilla pod.", price: "09", hue: "55" },
];

export function Drinks() {
  return (
    <section id="drinks" className="relative py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <Reveal>
              <p className="text-xs uppercase tracking-[0.4em] text-gold mb-6">— Signature Drinks</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-5xl md:text-7xl text-cream leading-[1.05]">
                The <span className="italic text-gradient-gold">house</span><br />pours.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="text-muted-foreground max-w-sm">
              Four expressions. Each one a small architecture of warmth, weight and quiet drama.
            </p>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {drinks.map((d, i) => (
            <Reveal key={d.name} delay={i * 0.08} y={60}>
              <motion.article
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                className="group relative h-[28rem] rounded-3xl glass overflow-hidden p-7 flex flex-col justify-between"
              >
                {/* Liquid hover orb */}
                <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700"
                  style={{ background: `radial-gradient(circle, oklch(0.78 0.18 ${d.hue} / 0.6), transparent 70%)` }} />
                <div className="absolute inset-x-0 bottom-0 h-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{ background: `linear-gradient(180deg, transparent, oklch(0.74 0.13 ${d.hue} / 0.15))` }} />

                {/* Abstract cup */}
                <div className="relative h-40 flex items-center justify-center">
                  <div className="relative h-32 w-32 rounded-full overflow-hidden border border-gold/30 glass-strong"
                    style={{ boxShadow: `inset 20px -20px 50px oklch(0.78 0.18 ${d.hue} / 0.35)` }}>
                    <div className="absolute inset-0" style={{
                      background: `radial-gradient(circle at 30% 30%, oklch(0.82 0.13 ${d.hue} / 0.7), oklch(0.18 0.03 40))`
                    }} />
                    {/* surface ring */}
                    <div className="absolute inset-3 rounded-full border border-cream/10" />
                  </div>
                  {/* steam */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity">
                    {[0,1,2].map(i => (
                      <div key={i} className="absolute bottom-0 w-1.5 h-1.5 rounded-full bg-cream/40 blur-sm animate-steam"
                        style={{ left: `${30 + i*20}%`, animationDelay: `${i*0.5}s` }} />
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold/80">{d.note}</p>
                  <h3 className="font-display text-2xl text-cream mt-2">{d.name}</h3>
                  <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{d.desc}</p>
                  <div className="mt-5 flex items-center justify-between pt-5 border-t border-border/60">
                    <span className="font-display text-xl text-gradient-gold">${d.price}</span>
                    <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground group-hover:text-gold transition-colors">Order →</span>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
