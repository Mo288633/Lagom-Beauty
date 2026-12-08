import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-navy px-7 py-20 text-center sm:px-10"
      data-testid="page-not-found"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,hsl(214_80%_16%)_0%,hsl(214_75%_20%)_55%,hsl(214_82%_12%)_100%)]" />
        <div className="absolute -left-20 top-24 h-64 w-64 rounded-full bg-brand/12 blur-3xl animate-float" />
        <div
          className="absolute -right-16 bottom-28 h-72 w-72 rounded-full bg-brand/10 blur-3xl animate-float"
          style={{ animationDelay: "2.5s" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,hsl(36_55%_57%_/_0.1),transparent_58%)]" />
      </div>

      <div className="relative z-10 flex max-w-xl flex-col items-center">
        <Link
          href="/"
          className="mb-10 animate-fade-in-up"
          data-testid="link-not-found-logo"
        >
          <img
            src="/logo.png"
            alt="Lagom Beauty"
            className="h-12 w-auto opacity-95 sm:h-14"
          />
        </Link>

        <p
          className="mb-3 font-serif text-[clamp(5.5rem,22vw,9rem)] font-semibold leading-none tracking-[-0.04em] text-brand/90 animate-fade-in-up stagger-2"
          aria-hidden
        >
          404
        </p>

        <h1
          className="mb-4 font-serif text-3xl font-semibold leading-[1.15] tracking-[-0.01em] text-cream animate-fade-in-up stagger-2 md:text-4xl"
          data-testid="text-not-found-title"
        >
          Page not found
        </h1>

        <p
          className="mb-10 max-w-md text-base leading-relaxed text-cream/70 animate-fade-in-up stagger-3 md:text-lg"
          data-testid="text-not-found-description"
        >
          This page has wandered off. Let&apos;s take you back to something
          beautiful.
        </p>

        <Link
          href="/"
          className="group hover-glow inline-flex items-center justify-center gap-2.5 rounded-full border border-brand/55 bg-brand px-7 py-3.5 text-[0.78rem] font-medium uppercase tracking-[0.22em] text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-2px_6px_rgba(0,0,0,0.18),0_8px_24px_-10px_hsl(36_55%_57%_/_0.45)] transition duration-300 hover:bg-brand/90 hover:border-brand/80 active:scale-[0.99] animate-fade-in-up stagger-4"
          data-testid="link-not-found-home"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
            strokeWidth={2}
            aria-hidden
          />
          <span className="leading-none">Back home</span>
        </Link>
      </div>
    </div>
  );
}
