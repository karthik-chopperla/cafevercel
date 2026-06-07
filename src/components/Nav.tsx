import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "./MagneticButton";

const links = [
  { label: "Experience", href: "#about" },
  { label: "Drinks", href: "#drinks" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reserve", href: "#reserve" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3 glass" : "py-6 bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative h-8 w-8">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold to-copper glow-amber" />
            <div className="absolute inset-1.5 rounded-full bg-background" />
            <div className="absolute inset-2.5 rounded-full bg-gradient-to-br from-copper to-gold" />
          </div>
          <span className="font-display text-xl tracking-wider text-cream">Maison Noir</span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a key={l.href} href={l.href}
              className="text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-gold transition-colors relative group">
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <MagneticButton variant="ghost" onClick={() => document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" })}>
            Book Table
          </MagneticButton>
        </div>

        <button onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-cream" aria-label="Menu">
          <div className="space-y-1.5">
            <span className={`block w-6 h-px bg-current transition-all ${open ? "rotate-45 translate-y-1.5" : ""}`} />
            <span className={`block w-6 h-px bg-current transition-all ${open ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-px bg-current transition-all ${open ? "-rotate-45 -translate-y-1.5" : ""}`} />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass mt-3 mx-6 rounded-2xl overflow-hidden">
            <nav className="flex flex-col p-6 gap-4">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                  className="text-sm uppercase tracking-[0.25em] text-cream/80 hover:text-gold">
                  {l.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
