import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { GallerySlider } from "@/components/Gallery";

const WHATSAPP_NUMBER = "905302854218";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Merhaba, randevu almak istiyorum.",
)}`;

const details = [
  {
    icon: Phone,
    label: "Telefon",
    value: "0530 285 42 18",
    hint: "Randevu için arayın",
    href: "tel:+905302854218",
    testId: "link-contact-phone",
  },
  {
    icon: Clock,
    label: "Çalışma Saatleri",
    value: "Pzt–Cmt · 09:00 – 20:00",
    testId: "text-contact-hours",
  },
  {
    icon: MapPin,
    label: "Adres",
    value: "Şehit Erdal Hamamcı Cad. No:4/I",
    hint: "Selçuklu, 03030 Afyonkarahisar",
    href: "https://www.google.com/maps/search/?api=1&query=Sel%C3%A7uklu%2C+%C5%9Eehit+Erdal+hamamc%C4%B1+cad+no%3A4%2FI%2C+03030+Afyonkarahisar+Merkez%2FAfyonkarahisar",
    testId: "link-contact-address",
  },
] as const;

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden rounded-b-[2rem] bg-navy px-0 pt-20 pb-14 shadow-[0_28px_60px_-18px_rgba(42,33,24,0.55)] md:rounded-b-[2.75rem] md:pt-24 md:pb-16 lg:pt-28 lg:pb-16"
      data-testid="section-contact"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,hsl(214_80%_16%)_0%,hsl(214_75%_20%)_55%,hsl(214_82%_12%)_100%)]" />
        <div className="absolute -left-16 top-28 h-56 w-56 rounded-full bg-brand/12 blur-3xl animate-float" />
        <div
          className="absolute -right-10 bottom-20 h-64 w-64 rounded-full bg-brand/10 blur-3xl animate-float"
          style={{ animationDelay: "2.5s" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_28%,hsl(36_55%_57%_/_0.08),transparent_55%)]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-7 sm:px-10">
        <div className="mb-12 max-w-xl md:mb-16">
          <h2
            className="mb-4 font-serif text-4xl font-semibold leading-[1.12] tracking-[-0.01em] text-brand animate-fade-in-up md:text-5xl lg:text-6xl"
            data-testid="text-contact-title"
          >
            Bizi Ziyaret Edin
          </h2>
          <p
            className="text-base leading-relaxed text-cream/80 animate-fade-in-up stagger-2 md:text-lg"
            data-testid="text-contact-subtitle"
          >
            Sakin ve özenli mekânımızda sizi ağırlamayı dört gözle bekliyoruz.
          </p>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div className="animate-fade-in-up stagger-3">
            <ul className="space-y-0">
              {details.map((item) => {
                const Icon = item.icon;
                const content = (
                  <>
                    <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand/35 text-brand">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="mb-1 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-brand/85">
                        {item.label}
                      </p>
                      <p
                        className="font-serif text-xl leading-snug tracking-[-0.01em] text-cream md:text-2xl"
                        data-testid={item.testId}
                      >
                        {item.value}
                      </p>
                      {"hint" in item && item.hint ? (
                        <p className="mt-1 text-sm text-cream/65">
                          {item.hint}
                        </p>
                      ) : null}
                    </div>
                    {"href" in item && item.href ? (
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-brand/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                    ) : null}
                  </>
                );

                return (
                  <li
                    key={item.label}
                    className="border-b border-brand/15 py-6 first:pt-0 last:border-b-0"
                  >
                    {"href" in item && item.href ? (
                      <a
                        href={item.href}
                        className="group flex items-start gap-4 transition-colors"
                        {...(item.href.startsWith("http")
                          ? {
                              target: "_blank",
                              rel: "noopener noreferrer",
                            }
                          : {})}
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-start gap-4">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div
            className="flex flex-col gap-6 animate-fade-in-up stagger-4"
            data-testid="card-gallery"
          >
            <GallerySlider variant="dark" />
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group hover-glow mx-auto inline-flex w-full max-w-sm items-center justify-center gap-2.5 rounded-full border border-brand/55 bg-brand px-6 py-3.5 text-[0.78rem] font-medium uppercase tracking-[0.22em] text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.28),inset_0_-2px_6px_rgba(0,0,0,0.18),0_8px_24px_-10px_hsl(36_55%_57%_/_0.45)] transition duration-300 hover:bg-brand/90 hover:border-brand/80 active:scale-[0.99]"
              data-testid="button-contact-whatsapp"
            >
              <SiWhatsapp className="size-[1.15em] shrink-0" aria-hidden />
              <span className="leading-none">WhatsApp ile Randevu</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
