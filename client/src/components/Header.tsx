import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { ChevronDown, Menu, X } from "lucide-react";
import { services } from "@/lib/services";

export default function Header() {
  const [location, setLocation] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const servicesMenuRef = useRef<HTMLDivElement>(null);
  const isHome = location === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location]);

  useEffect(() => {
    setIsServicesOpen(false);
    setIsMobileServicesOpen(false);
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (!isServicesOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!servicesMenuRef.current?.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsServicesOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isServicesOpen]);

  const goHomeTop = () => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
    if (isHome) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setLocation("/");
  };

  const goToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);

    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    setLocation("/");
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const navItems = [
    { label: "İletişim", id: "contact", onClick: () => goToSection("contact") },
  ];

  // Off-home pages have light backgrounds — keep the solid header style.
  const solid = !isHome || isScrolled || isMobileMenuOpen;

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      data-testid="header-navigation"
    >
      <div className="pointer-events-auto mx-auto max-w-5xl">
        <div
          className={`relative rounded-full px-4 py-2.5 transition-all duration-300 sm:px-5 sm:py-3 ${
            solid
              ? "header-flute bg-background/90 shadow-[0_8px_28px_-12px_hsl(36_40%_30%/0.45)] ring-1 ring-black/5 backdrop-blur-md"
              : "bg-transparent shadow-none ring-0 backdrop-blur-none"
          }`}
        >
          <div className="relative z-[1] flex items-center justify-between gap-4 sm:gap-6">
            <button
              onClick={goHomeTop}
              className={`shrink-0 transition-all duration-300 ${
                solid
                  ? "opacity-100 translate-y-0"
                  : "pointer-events-none opacity-0 -translate-y-1"
              }`}
              data-testid="button-logo"
              aria-label="Lagom Beauty"
              aria-hidden={!solid}
              tabIndex={solid ? 0 : -1}
            >
              <img
                src="/logo.png"
                alt="Lagom Beauty"
                className="h-7 w-auto sm:h-9"
              />
            </button>

            <nav className="hidden items-center gap-6 bg-transparent md:flex lg:gap-7">
              <div className="relative" ref={servicesMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsServicesOpen((open) => !open)}
                  aria-expanded={isServicesOpen}
                  aria-haspopup="menu"
                  className={`group relative inline-flex items-center gap-1.5 py-1 text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-colors ${
                    solid
                      ? "text-foreground/75 hover:text-primary"
                      : "text-cream/90 hover:text-cream"
                  }`}
                  data-testid="link-nav-services"
                >
                  Hizmetler
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      isServicesOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={2}
                    aria-hidden
                  />
                  <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-brand transition-all duration-300 group-hover:w-full" />
                </button>

                {isServicesOpen && (
                  <div
                    role="menu"
                    className="absolute left-1/2 top-[calc(100%+0.85rem)] z-50 w-64 -translate-x-1/2 overflow-hidden rounded-2xl bg-background/95 py-2 shadow-[0_12px_32px_-14px_hsl(36_40%_30%/0.55)] ring-1 ring-black/5 backdrop-blur-md"
                    data-testid="menu-nav-services"
                  >
                    {services.map((service) => {
                      const Icon = service.icon;
                      return (
                        <Link
                          key={service.href}
                          href={service.href}
                          role="menuitem"
                          onClick={() => setIsServicesOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-left text-[0.8rem] font-medium text-foreground/80 transition-colors hover:bg-primary/10 hover:text-primary"
                          data-testid={`link-nav-service-${service.href.split("/").pop()}`}
                        >
                          {Icon ? (
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                              <Icon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
                            </span>
                          ) : null}
                          {service.title}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={item.onClick}
                  className={`group relative py-1 text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-colors ${
                    solid
                      ? "text-foreground/75 hover:text-primary"
                      : "text-cream/90 hover:text-cream"
                  }`}
                  data-testid={`link-nav-${item.id}`}
                >
                  {item.label}
                  <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-brand transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </nav>

            <button
              type="button"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden ${
                solid
                  ? "border-primary/50 text-primary hover:bg-primary/10"
                  : "border-brand/50 text-brand hover:bg-brand/10"
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
              aria-label={isMobileMenuOpen ? "Menüyü kapat" : "Menüyü aç"}
            >
              {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="mt-2 rounded-[1.75rem] bg-background/95 px-4 py-3 shadow-[0_8px_28px_-12px_hsl(36_40%_30%/0.45)] ring-1 ring-black/5 backdrop-blur-md md:hidden">
            <nav>
              <div className="border-b border-border">
                <button
                  type="button"
                  onClick={() => setIsMobileServicesOpen((open) => !open)}
                  aria-expanded={isMobileServicesOpen}
                  className="flex w-full items-center justify-between py-3 text-left font-serif text-lg text-foreground transition-colors hover:text-primary"
                  data-testid="link-mobile-services"
                >
                  Hizmetler
                  <ChevronDown
                    className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${
                      isMobileServicesOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={2}
                    aria-hidden
                  />
                </button>
                {isMobileServicesOpen && (
                  <div className="pb-3 pl-1" data-testid="menu-mobile-services">
                    {services.map((service) => {
                      const Icon = service.icon;
                      return (
                        <Link
                          key={service.href}
                          href={service.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center gap-3 py-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                          data-testid={`link-mobile-service-${service.href.split("/").pop()}`}
                        >
                          {Icon ? (
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                              <Icon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden />
                            </span>
                          ) : null}
                          {service.title}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={item.onClick}
                  className="block w-full border-b border-border py-3 text-left font-serif text-lg text-foreground transition-colors last:border-b-0 hover:text-primary"
                  data-testid={`link-mobile-${item.id}`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
