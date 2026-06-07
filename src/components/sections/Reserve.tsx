import { useState } from "react";
import { Reveal } from "../Reveal";
import { MagneticButton } from "../MagneticButton";

export function Reserve() {
  const [form, setForm] = useState({ name: "", date: "", time: "19:00", guests: "2" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Reservation request received, ${form.name || "guest"}. We will confirm shortly.`);
  };

  return (
    <section id="reserve" className="relative py-32 md:py-48 overflow-hidden">
      <div className="absolute inset-0 -z-10" style={{
        background: "radial-gradient(ellipse at 50% 50%, oklch(0.32 0.08 55 / 0.25), transparent 70%)",
      }} />

      <div className="mx-auto max-w-5xl px-6">
        <div className="glass-strong rounded-[2.5rem] p-10 md:p-16 relative overflow-hidden">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full blur-3xl opacity-50"
            style={{ background: "radial-gradient(circle, oklch(0.78 0.18 65 / 0.5), transparent 70%)" }} />

          <div className="relative grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Reveal>
                <p className="text-xs uppercase tracking-[0.4em] text-gold mb-6">— Reserve</p>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="font-display text-4xl md:text-5xl text-cream leading-[1.05]">
                  Hold a <span className="italic text-gradient-gold">table</span> at the counter.
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-muted-foreground mt-6 leading-relaxed">
                  Bar seating for two to six, with a direct view of the brew. Sittings every
                  ninety minutes, Tuesday through Sunday.
                </p>
              </Reveal>
            </div>

            <form onSubmit={submit} className="space-y-5">
              <Field label="Name">
                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                  required placeholder="Your name"
                  className="w-full bg-transparent border-0 border-b border-border focus:border-gold outline-none py-2 text-cream placeholder:text-muted-foreground/50" />
              </Field>
              <div className="grid grid-cols-2 gap-5">
                <Field label="Date">
                  <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} required
                    className="w-full bg-transparent border-0 border-b border-border focus:border-gold outline-none py-2 text-cream" />
                </Field>
                <Field label="Time">
                  <input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })}
                    className="w-full bg-transparent border-0 border-b border-border focus:border-gold outline-none py-2 text-cream" />
                </Field>
              </div>
              <Field label="Guests">
                <select value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })}
                  className="w-full bg-transparent border-0 border-b border-border focus:border-gold outline-none py-2 text-cream">
                  {[1,2,3,4,5,6].map(n => <option key={n} value={n} className="bg-card">{n} {n===1?"guest":"guests"}</option>)}
                </select>
              </Field>
              <div className="pt-4">
                <MagneticButton>Request Table</MagneticButton>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.3em] text-gold/80">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}
