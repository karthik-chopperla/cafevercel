import { createFileRoute } from "@tanstack/react-router";
import { SmoothScroll } from "@/components/SmoothScroll";
import { CursorGlow } from "@/components/CursorGlow";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Drinks } from "@/components/sections/Drinks";
import { Desserts } from "@/components/sections/Desserts";
import { Menu } from "@/components/sections/Menu";
import { Chef } from "@/components/sections/Chef";
import { Testimonials } from "@/components/sections/Testimonials";
import { Gallery } from "@/components/sections/Gallery";
import { Reserve } from "@/components/sections/Reserve";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Noir — Brewed Beyond Ordinary" },
      { name: "description", content: "A luxury cafe experience crafted with passion, atmosphere, and unforgettable flavors. Single-origin coffee, premium desserts, and a room sculpted from warm shadow." },
      { property: "og:title", content: "Maison Noir — Brewed Beyond Ordinary" },
      { property: "og:description", content: "A luxury cafe experience crafted with passion, atmosphere, and unforgettable flavors." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="grain relative bg-background text-foreground overflow-x-hidden">
      <SmoothScroll />
      <CursorGlow />
      <Nav />
      <main>
        <Hero />
        <About />
        <Drinks />
        <Desserts />
        <Menu />
        <Chef />
        <Testimonials />
        <Gallery />
        <Reserve />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
