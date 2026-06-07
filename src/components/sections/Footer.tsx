export function Footer() {
  return (
    <footer className="relative py-16 border-t border-border/50">
      <div className="absolute inset-x-0 -top-32 h-32 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center top, oklch(0.74 0.13 60 / 0.15), transparent 70%)" }} />
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-10">
          <h2 className="font-display text-6xl md:text-9xl text-gradient-gold tracking-tighter leading-none">
            Maison Noir
          </h2>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-border/50">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            © {new Date().getFullYear()} Maison Noir — Atelier of Coffee
          </p>
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Crafted with intention
          </p>
        </div>
      </div>
    </footer>
  );
}
