import type { Route } from "./+types/home";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { Hero } from "../components/sections/Hero";
import { About } from "../components/sections/About";
import { Services } from "../components/sections/Services";
import { Products } from "../components/sections/Products";
import { Gallery } from "../components/sections/Gallery";
import { Testimonials } from "../components/sections/Testimonials";
import { Contact } from "../components/sections/Contact";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Mubarak Hasen | Black Lion Gym" },
    { name: "description", content: "Personal Trainer & Boxing Coach in Addis Ababa" },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-dark)] text-white selection:bg-[var(--color-neon-gold)] selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Products />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
