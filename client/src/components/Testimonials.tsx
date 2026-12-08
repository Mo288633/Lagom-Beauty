import { Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselDots,
} from "@/components/ui/services-card";
import { cn } from "@/lib/utils";



const testimonials = [
  {
    quote:
      "İlgi açısından, ortam açısından çok konforlu. Protez tırnak ve ipek kirpik yaptırdım ve çok memnun kaldım. Çalışanları da o kadar güler yüzlü ki ortam neşe dolu — kesinlikle tavsiye ederim.",
    name: "Naz Y.",
    initials: "NY",
    rating: 5,
  },
  {
    quote:
      "Uzun zamandır burayı tercih ediyorum. İpek kirpik, tırnak ve cilt bakımı işlemlerini aldım. Her seferinde çok memnun kalarak ayrılıyorum. Güler yüz ve kaliteli işlem için tek adres.",
    name: "Sultan Y.",
    initials: "SY",
    rating: 5,
  },
  {
    quote:
      "Bugün cilt bakımı yaptırdım. Çok memnun kaldım. İşini çok iyi bilen, çok kibar, çok temiz, çok tecrübeli kişiler çalışıyor. Manikür, pedikür, ipek kirpik, lazer, protez tırnak… kesinlikle tavsiye ederim.",
    name: "Ayşegül Ç.",
    initials: "AÇ",
    rating: 5,
  },
  {
    quote:
      "Burayı çok seviyorum. Afyon’un en nitelikli ve kaliteli tırnak işçiliğini ben burada keşfettim. Çalışanlar çok samimi ve ilgili. Gerçekten buraya birkaç kez tırnaklarımı yaptırmak için gittim ve hâlâ da gitmeye devam ediyorum. Tıpkı istediğiniz şekilde tırnağınız yapılıyor; çok memnun kalarak ayrılıyorum.",
    name: "Bilinmiyor K.",
    initials: "BK",
    rating: 5,
  },
] as const;

const RATING = 4.9;
const REVIEW_COUNT = 635;

function StarRating({
  rating = 5,
  size = "sm",
}: {
  rating?: number;
  size?: "sm" | "md";
}) {
  const sizeClass = size === "md" ? "h-4 w-4" : "h-3 w-3";

  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={cn(
            sizeClass,
            i < rating
              ? "fill-brand text-brand"
              : "fill-transparent text-brand/35",
          )}
        />
      ))}
    </div>
  );
}

function GoogleWord() {
  const letters = [
    { char: "G", color: "#4285F4" },
    { char: "o", color: "#EA4335" },
    { char: "o", color: "#FBBC05" },
    { char: "g", color: "#4285F4" },
    { char: "l", color: "#34A853" },
    { char: "e", color: "#EA4335" },
  ] as const;

  return (
    <span
      className="inline-flex items-baseline font-medium tracking-tight"
      aria-label="Google"
    >
      {letters.map((letter, index) => (
        <span key={`${letter.char}-${index}`} style={{ color: letter.color }}>
          {letter.char}
        </span>
      ))}
    </span>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative z-0 overflow-hidden bg-gradient-to-b from-secondary/30 via-background to-background py-20 md:py-24 lg:py-28"
      data-testid="section-testimonials"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-px w-[min(42rem,70%)] -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/35 to-transparent" />
        <div className="absolute left-1/2 bottom-0 h-px w-[min(42rem,70%)] -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/35 to-transparent" />
        <div className="absolute -right-24 top-32 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -left-20 bottom-16 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-7 sm:px-10">
        <div className="mb-10 max-w-2xl text-left md:mb-14">
          <h2
            className="mb-4 font-serif text-4xl font-semibold leading-[1.12] tracking-[-0.01em] text-primary animate-fade-in-up md:text-5xl lg:text-6xl"
            data-testid="text-testimonials-title"
          >
            Kind Words
          </h2>
          <p
            className="text-base leading-relaxed text-muted-foreground animate-fade-in-up stagger-2 md:text-lg"
            data-testid="text-testimonials-subtitle"
          >
            Over{" "}
            <span className="font-semibold text-foreground">{REVIEW_COUNT}+</span>{" "}
            reviews on <GoogleWord /> from our clients{" "}
          </p>
          <div
            className="mt-4 flex items-center justify-start gap-2.5 animate-fade-in-up stagger-3"
            data-testid="text-testimonials-rating"
          >
            <span className="text-sm font-medium tracking-wide text-foreground/80">
              {RATING.toFixed(1)} / 5.0
            </span>
            <StarRating rating={5} size="md" />
          </div>
        </div>

        <div className="w-full animate-fade-in-up stagger-4">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="relative w-full"
          >
            <CarouselContent className="-ml-3 sm:-ml-4">
              {testimonials.map((item, index) => (
                <CarouselItem
                  key={item.name}
                  className="basis-[78%] pl-3 sm:basis-1/2 sm:pl-4"
                  data-testid={`testimonial-${index + 1}`}
                >
                  <article className="flex h-full min-h-[220px] flex-col justify-between rounded-2xl bg-card p-6 shadow-[0_10px_30px_-18px_rgba(42,33,24,0.28)] ring-1 ring-black/[0.04] md:min-h-[240px] md:p-7">
                    <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                      {item.quote}
                    </p>

                    <footer className="mt-8 flex items-end justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 font-serif text-xs font-semibold text-primary"
                          aria-hidden
                        >
                          {item.initials}
                        </div>
                        <div className="min-w-0">
                          <cite className="block truncate text-sm font-semibold not-italic text-foreground">
                            {item.name}
                          </cite>
                          <div className="mt-1">
                            <StarRating rating={item.rating} />
                          </div>
                        </div>
                      </div>
                      <span
                        aria-hidden
                        className="font-serif text-4xl leading-none text-primary/35"
                      >
                        {"\u201D"}
                      </span>
                    </footer>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselNext className="hidden border-0 bg-foreground/10 text-foreground hover:bg-foreground/20 md:inline-flex" />
            <CarouselDots
              count={testimonials.length}
              labels={testimonials.map((item) => item.name)}
              label="Testimonial slides"
            />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
