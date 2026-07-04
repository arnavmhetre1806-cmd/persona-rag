import { Hero } from "@/components/landing/hero";
import { PersonaCard } from "@/components/landing/persona-card";
import { Footer } from "@/components/landing/footer";
import { Logo } from "@/components/ui/logo";
import { PERSONAS } from "@/constants/personas";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Navigation */}
      <nav className="flex h-16 items-center justify-between px-6 md:px-10">
        <Logo />
        <div className="flex items-center gap-2">
          <span className="text-[13px] text-zinc-500">
            Choose a persona to begin
          </span>
        </div>
      </nav>

      {/* Hero */}
      <Hero />

      {/* Persona Cards */}
      <section className="mx-auto w-full max-w-4xl px-6 pb-24 md:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          {PERSONAS.map((persona, index) => (
            <PersonaCard key={persona.id} persona={persona} index={index} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}
