import { useLayoutEffect, useRef } from "react";
import { SiInstagram, SiTiktok } from "react-icons/si";
import { Link } from "wouter";
import { services } from "@/lib/services";

type FooterProps = {
  /** Pin the footer under the page so the last section unveils it on scroll */
  reveal?: boolean;
};

export default function Footer({ reveal = false }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!reveal) return;

    const footer = footerRef.current;
    const spacer = spacerRef.current;
    if (!footer || !spacer) return;

    const sync = () => {
      // offsetHeight is reliable for fixed elements; keep spacer in sync for scroll room
      const height = Math.ceil(footer.getBoundingClientRect().height);
      spacer.style.height = `${height}px`;
    };

    sync();
    const frame = window.requestAnimationFrame(sync);
    const observer = new ResizeObserver(sync);
    observer.observe(footer);
    window.addEventListener("resize", sync);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [reveal]);

  const footer = (
    <footer
      ref={footerRef}
      className={
        reveal
          ? "fixed inset-x-0 bottom-0 z-0 bg-card py-12"
          : "border-t border-card-border bg-card py-12"
      }
      data-testid="footer"
    >
      <div className="mx-auto max-w-5xl px-7 sm:px-10">
        <div className="mb-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <img
              src="/logo-hero.png"
              alt="Lagom Beauty"
              className="mb-4 h-14 w-auto"
            />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Afyonkarahisar’da sakin, özenli bir mekânda güzellik ve bakım.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-foreground/70">
              Hizmetler
            </h4>
            <ul className="space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-muted-foreground transition-colors hover:text-primary"
                    data-testid={`link-footer-service-${service.href.split("/").pop()}`}
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-foreground/70">
              Bizi Takip Edin
            </h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/lagombeautys"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-elevate active-elevate-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all"
                aria-label="Instagram"
                data-testid="link-social-instagram"
              >
                <SiInstagram className="h-5 w-5" />
              </a>

              <a
                href="https://www.tiktok.com/@lagombeautys"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-elevate active-elevate-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-all"
                aria-label="TikTok"
                data-testid="link-social-tiktok"
              >
                <SiTiktok className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t border-border pt-3 text-[11px] leading-tight text-muted-foreground">
          <span>&copy; {currentYear} Lagom Beauty. Tüm hakları saklıdır.</span>
          <Link href="/privacy" className="transition-colors hover:text-primary">
            Gizlilik Politikası
          </Link>
          <Link href="/terms" className="transition-colors hover:text-primary">
            Kullanım Koşulları
          </Link>
        </div>
      </div>
    </footer>
  );

  if (!reveal) return footer;

  return (
    <>
      <div
        ref={spacerRef}
        aria-hidden
        className="pointer-events-none"
        data-footer-reveal-spacer
      />
      {footer}
    </>
  );
}
