import { ArrowRight } from "lucide-react";
import { LiquidGlassButton } from "@/components/ui/apple-tahoe-liquid-glass-button";

const goldButtonStyle = {
  color: "#ffffff",
  backgroundColor: "transparent",
  boxShadow:
    "0 2px 10px rgb(0 0 0 / 0.14), 0 10px 28px -6px hsl(36 55% 57% / 0.4)",
} as const;

export default function Hero() {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative z-10 flex w-full items-center justify-center overflow-hidden rounded-b-[2rem] shadow-[0_28px_60px_-18px_rgba(42,33,24,0.55)] md:rounded-b-[2.75rem] lg:h-[100svh]"
      data-testid="section-hero"
    >
      {/* Mobile: image height. Large screens: fill the viewport */}
      <img
        src="/salon-hero.jpg"
        alt="Afyonkarahisar'daki Lagom Beauty salon iç mekânı"
        className="block h-auto w-full lg:absolute lg:inset-0 lg:h-full lg:w-full lg:object-cover lg:object-[center_28%]"
      />

      {/* Soft veil so white type stays readable */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/45 via-black/30 to-black/55" />

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-40 right-20 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 left-1/3 w-24 h-24 bg-secondary/10 rounded-full blur-2xl animate-float"
          style={{ animationDelay: "4s" }}
        />
      </div>

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 py-24 text-center sm:py-32">
        <div className="max-w-4xl">
          <div
            className="mb-6 flex justify-center animate-fade-in-up"
            data-testid="text-hero-brand"
          >
            <img
              src="/logo-hero.png"
              alt="Lagom Beauty"
              className="mt-8 h-28 w-auto drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:mt-12 sm:h-36 md:mt-16 md:h-44 lg:mt-20 lg:h-52"
            />
          </div>
          <h1
            className="mb-5 font-serif text-2xl font-semibold leading-snug tracking-[-0.01em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] animate-fade-in-up stagger-2 sm:text-3xl md:text-4xl"
            data-testid="text-hero-title"
          >
            Afyonkarahisar&apos;da Güzellik Salonu
          </h1>
          <p
            className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-white/80 animate-fade-in-up stagger-3 md:text-lg"
            data-testid="text-hero-description"
          >
            Jel manikür, cilt bakımı, kirpik lifting, lazer epilasyon ve
            wellness uygulamaları — sakin, özenli bir mekânda.
          </p>
          <div className="flex justify-center animate-fade-in-up stagger-4">
            <LiquidGlassButton
              size="lg"
              material="clear"
              appearance="light"
              tint="#ce9d55"
              interactive
              refraction={18}
              bezel={24}
              saturation={1.35}
              brightness={1.12}
              className="group bg-transparent hover-glow"
              style={goldButtonStyle}
              onClick={() => scrollToSection("services")}
              data-testid="button-view-services"
            >
              Hizmetleri Gör
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                strokeWidth={2}
                aria-hidden
              />
            </LiquidGlassButton>
          </div>
        </div>
      </div>

      {/* Scroll Indicator — desktop only */}
      <div className="absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 animate-bounce md:block">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/30 p-2">
          <div className="h-3 w-1 animate-pulse rounded-full bg-white/50" />
        </div>
      </div>
    </section>
  );
}
