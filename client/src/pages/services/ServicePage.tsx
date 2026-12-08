import { Link } from "wouter";
import { ArrowLeft, Check, Clock, Star } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

const WHATSAPP_NUMBER = "905302854218";

function whatsappBookUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type ServiceReview = {
  name: string;
  initials: string;
  rating?: number;
  quote: string;
};

export type ServicePageProps = {
  title: string;
  description: string;
  price: string;
  duration: string;
  image: string;
  imageAlt?: string;
  includes: string[];
  reviews?: ServiceReview[];
  whatsappMessage: string;
};

function StarRating({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`5 üzerinden ${rating} yıldız`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < rating
              ? "fill-primary text-primary"
              : "fill-transparent text-primary/30"
          }`}
        />
      ))}
    </div>
  );
}

export default function ServicePage({
  title,
  description,
  price,
  duration,
  image,
  imageAlt,
  includes,
  reviews = [],
  whatsappMessage,
}: ServicePageProps) {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-lg pb-36 md:max-w-2xl md:pb-40 lg:max-w-3xl">
        {/* Hero */}
        <div className="relative animate-fade-in">
          <Link
            href="/"
            className="absolute left-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition hover:bg-black/50 md:left-5 md:top-5"
            aria-label="Geri dön"
            data-testid="button-service-back"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden />
          </Link>

          <div className="overflow-hidden rounded-b-[1.75rem] shadow-[0_14px_32px_-16px_rgba(42,33,24,0.22)] md:rounded-b-[2.25rem] md:shadow-[0_18px_40px_-18px_rgba(42,33,24,0.26)]">
            <img
              src={image}
              alt={imageAlt ?? title}
              className="aspect-[4/3] w-full object-cover md:aspect-[16/10]"
            />
          </div>
        </div>

        {/* Content */}
        <main className="px-6 pt-8 md:px-8 md:pt-10 lg:pt-12">
          <div className="animate-fade-in-up">
            <h1
              className="font-serif text-3xl font-semibold leading-[1.15] tracking-[-0.01em] text-foreground md:text-4xl lg:text-[2.75rem]"
              data-testid="text-service-title"
            >
              {title}
            </h1>

            <div
              className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-foreground/85 md:text-[0.95rem]"
              data-testid="text-service-meta"
            >
              <span>{price}</span>
              <span className="text-foreground/35" aria-hidden>
                •
              </span>
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-primary" aria-hidden />
                {duration}
              </span>
            </div>

            <p
              className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground"
              data-testid="text-service-description"
            >
              {description}
            </p>
          </div>

          {/* What's included */}
          <section className="mt-12 animate-fade-in-up stagger-2 md:mt-14">
            <h2 className="font-serif text-2xl font-semibold leading-snug tracking-[-0.01em] text-foreground md:text-[1.75rem]">
              Neler dahil
            </h2>

            <ul
              className="mt-5 space-y-4 rounded-2xl bg-card p-5 shadow-[0_1px_0_rgba(42,33,24,0.04)] ring-1 ring-border/60 md:mt-6 md:space-y-5 md:p-6"
              data-testid="list-service-includes"
            >
              {includes.map((item) => (
                <li key={item} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                    <Check className="h-3 w-3 text-primary" strokeWidth={3} />
                  </span>
                  <span className="text-[0.95rem] leading-relaxed text-foreground/85">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* Reviews */}
          {reviews.length > 0 && (
            <section className="mt-12 animate-fade-in-up stagger-3 md:mt-14">
              <h2 className="font-serif text-2xl font-semibold leading-snug tracking-[-0.01em] text-foreground md:text-[1.75rem]">
                Müşteri Yorumları
              </h2>

              <div className="mt-5 space-y-4 md:mt-6 md:space-y-5">
                {reviews.map((review) => (
                  <article
                    key={`${review.name}-${review.quote.slice(0, 24)}`}
                    className="rounded-2xl bg-card p-5 shadow-[0_1px_0_rgba(42,33,24,0.04)] ring-1 ring-border/60 md:p-6"
                    data-testid={`review-${review.initials.toLowerCase()}`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/15 font-serif text-sm font-semibold text-primary"
                        aria-hidden
                      >
                        {review.initials}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <h3 className="text-[0.95rem] font-semibold text-foreground">
                            {review.name}
                          </h3>
                          <StarRating rating={review.rating ?? 5} />
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          {review.quote}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Sticky WhatsApp booking */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-primary/15 bg-background/90 px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md md:px-8">
        <div className="mx-auto w-full max-w-lg md:max-w-2xl lg:max-w-3xl">
          <a
            href={whatsappBookUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="group hover-glow inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/55 bg-primary px-6 py-3.5 text-[0.78rem] font-medium uppercase tracking-[0.22em] text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-2px_6px_rgba(0,0,0,0.18),0_8px_24px_-10px_hsl(38_54%_46%_/_0.45)] transition duration-300 hover:bg-primary/90 hover:border-primary/80 active:scale-[0.99]"
            data-testid="button-service-whatsapp"
          >
            <SiWhatsapp className="size-[1.1em] shrink-0" aria-hidden />
            <span className="leading-none">WhatsApp ile Randevu</span>
          </a>
        </div>
      </div>
    </div>
  );
}
