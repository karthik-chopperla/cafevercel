import { Reveal } from "../Reveal";

export function Contact() {
  return (
    <section id="contact" className="relative py-32 md:py-48">
      <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-3 gap-12">
        <Reveal>
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gold mb-5">— Visit</p>
            <p className="font-display text-3xl text-cream leading-tight">
              14 Rue de la Lune<br />Paris, 75002
            </p>
            <p className="text-muted-foreground mt-4 text-sm">Tue – Sun, 8:00 — 23:00</p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gold mb-5">— Contact</p>
            <a href="mailto:hello@maisonnoir.cafe" className="font-display text-3xl text-cream hover:text-gradient-gold block">
              hello@maisonnoir.cafe
            </a>
            <p className="text-muted-foreground mt-4 text-sm">+33 1 42 00 00 00</p>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-gold mb-5">— Follow</p>
            <ul className="space-y-2 font-display text-xl">
              {["Instagram", "Journal", "Newsletter"].map(s => (
                <li key={s}>
                  <a href="#" className="text-cream hover:text-gradient-gold transition-all">
                    {s} →
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
