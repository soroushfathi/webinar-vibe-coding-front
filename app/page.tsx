import { Navbar } from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";

const designVariations = [
  {
    name: "Minimal Focus",
    tone: "Calm",
    description:
      "Shift to pure grayscale backgrounds, heavier typography, and subtler motion to let storytelling and resumes take center stage.",
    accent: "border-white/20 bg-white/5",
  },
  {
    name: "Glass + Neon",
    tone: "Experimental",
    description:
      "Add translucent glass panels, neon outlines, and gradient glow shadows; ideal for the neon irises of AI creativity.",
    accent: "border-cyan-400/50 bg-gradient-to-b from-slate-900/60 via-cyan-900/30 to-black",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-slate-900 to-slate-950 text-white">
      <Navbar />
      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-6 md:py-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <section className="space-y-4">
          <div>
            <p className="text-sm uppercase tracking-widest text-cyan-300/80">Variations</p>
            <h2 className="text-3xl font-semibold text-white/90">Alternative looks to explore</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {designVariations.map((variation) => (
              <div
                key={variation.name}
                className={`rounded-3xl border p-6 shadow-xl shadow-black/60 backdrop-blur transition hover:-translate-y-1 ${variation.accent}`}
              >
                <p className="text-xs uppercase tracking-[0.3em] text-white/60">{variation.tone}</p>
                <p className="mt-2 text-2xl font-semibold text-white">{variation.name}</p>
                <p className="mt-3 text-sm text-white/70">{variation.description}</p>
                <p className="mt-4 text-[11px] uppercase tracking-[0.5em] text-white/40">Preserve grid, adjust hues, and animate selectively.</p>
              </div>
            ))}
          </div>
        </section>
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
