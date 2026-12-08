import * as React from "react";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight, type LucideIcon } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType, EmblaOptionsType, EmblaPluginType } from "embla-carousel";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// --- Carousel Context ---
type CarouselApi = EmblaCarouselType | undefined;
type CarouselOptions = EmblaOptionsType;
type CarouselPlugin = EmblaPluginType[];
type CarouselProps = {
  opts?: CarouselOptions;
  plugins?: CarouselPlugin;
  orientation?: "horizontal" | "vertical";
  setApi?: (api: CarouselApi) => void;
};
type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: ReturnType<typeof useEmblaCarousel>[1];
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
} & CarouselProps;

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }
  return context;
}

// --- Main Carousel Component ---
const Carousel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & CarouselProps
>(
  (
    {
      orientation = "horizontal",
      opts,
      setApi,
      plugins,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const [carouselRef, api] = useEmblaCarousel(
      {
        ...opts,
        axis: orientation === "horizontal" ? "x" : "y",
      },
      plugins,
    );
    const [canScrollPrev, setCanScrollPrev] = React.useState(false);
    const [canScrollNext, setCanScrollNext] = React.useState(false);

    const onSelect = React.useCallback((api: CarouselApi) => {
      if (!api) return;
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    }, []);

    const scrollPrev = React.useCallback(() => {
      api?.scrollPrev();
    }, [api]);

    const scrollNext = React.useCallback(() => {
      api?.scrollNext();
    }, [api]);

    const handleKeyDown = React.useCallback(
      (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          scrollPrev();
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          scrollNext();
        }
      },
      [scrollPrev, scrollNext],
    );

    React.useEffect(() => {
      if (!api || !setApi) return;
      setApi(api);
    }, [api, setApi]);

    React.useEffect(() => {
      if (!api) return;
      onSelect(api);
      api.on("reInit", onSelect);
      api.on("select", onSelect);
      return () => {
        api.off("select", onSelect);
      };
    }, [api, onSelect]);

    return (
      <CarouselContext.Provider
        value={{
          carouselRef,
          api,
          opts,
          orientation,
          scrollPrev,
          scrollNext,
          canScrollPrev,
          canScrollNext,
        }}
      >
        <div
          ref={ref}
          onKeyDownCapture={handleKeyDown}
          className={cn("relative", className)}
          role="region"
          aria-roledescription="carousel"
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    );
  },
);
Carousel.displayName = "Carousel";

// --- Carousel Content ---
const CarouselContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { carouselRef, orientation } = useCarousel();
  return (
    <div ref={carouselRef} className="overflow-hidden">
      <div
        ref={ref}
        className={cn(
          "flex",
          orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
          className,
        )}
        {...props}
      />
    </div>
  );
});
CarouselContent.displayName = "CarouselContent";

// --- Carousel Item ---
const CarouselItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { orientation } = useCarousel();
  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className,
      )}
      {...props}
    />
  );
});
CarouselItem.displayName = "CarouselItem";

// --- Carousel Controls ---
const CarouselNext = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
  const { scrollNext, canScrollNext } = useCarousel();
  return (
    <Button
      ref={ref}
      variant={variant}
      size={size}
      className={cn(
        // Button's hover-elevate sets position:relative; !absolute wins that fight
        "!absolute z-10 h-10 w-10 rounded-full",
        "left-auto !right-2 top-1/2 -translate-y-1/2",
        className,
      )}
      onClick={scrollNext}
      disabled={!canScrollNext}
      {...props}
    >
      <ArrowRight className="h-4 w-4" />
      <span className="sr-only">Sonraki slayt</span>
    </Button>
  );
});
CarouselNext.displayName = "CarouselNext";

// --- Scroll Indicators ---
const CarouselDots = ({
  count,
  labels,
  label = "Slaytlar",
}: {
  count: number;
  labels?: string[];
  label?: string;
}) => {
  const { api } = useCarousel();
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  React.useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setSelectedIndex(api.selectedScrollSnap());
    };

    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  return (
    <div
      className="mt-5 flex items-center justify-center gap-1.5"
      role="tablist"
      aria-label={label}
    >
      {Array.from({ length: count }).map((_, index) => {
        const active = index === selectedIndex;
        return (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={labels?.[index] ?? `Slayt ${index + 1}'e git`}
            onClick={() => api?.scrollTo(index)}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              active
                ? "w-5 bg-primary"
                : "w-1.5 bg-foreground/20 hover:bg-foreground/40",
            )}
          />
        );
      })}
    </div>
  );
};

// --- Service Card & Carousel Section ---
export interface Service {
  title: string;
  description: string;
  image: string;
  href: string;
  price: string;
  icon?: LucideIcon;
}

export const ServiceCard = ({
  service,
  index,
}: {
  service: Service;
  index: number;
}) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 36 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.08,
      },
    },
  };

  return (
    <motion.div variants={cardVariants} className="h-full">
      <Link
        href={service.href}
        className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-secondary transition-colors duration-300 hover:bg-accent sm:rounded-[2rem]"
        data-testid={`service-card-${service.href.split("/").pop()}`}
      >
        <div className="aspect-[4/3] w-full overflow-hidden rounded-b-[1.25rem] sm:rounded-b-[1.5rem]">
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            loading="lazy"
          />
        </div>

        <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-4 sm:gap-3.5 sm:px-6 sm:pb-6 sm:pt-5">
          <div className="space-y-1.5">
            <h3 className="font-serif text-[1.15rem] font-semibold leading-snug text-foreground sm:text-[1.25rem]">
              {service.title}
            </h3>
            <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
              {service.description}
            </p>
          </div>
          <div className="mt-auto flex flex-col gap-0 pt-1 text-foreground">
            {service.price.startsWith("başlayan ") && (
              <span className="text-[0.65rem] font-medium uppercase leading-none tracking-[0.18em] text-muted-foreground">
                başlayan
              </span>
            )}
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[0.95rem] font-semibold tabular-nums leading-none sm:text-base">
                {service.price.startsWith("başlayan ")
                  ? service.price.slice("başlayan ".length)
                  : service.price}
              </span>
              <span
                className="inline-flex shrink-0 self-baseline text-foreground/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-foreground"
                aria-hidden
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export const ServiceGrid = ({ services }: { services: Service[] }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ staggerChildren: 0.08 }}
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
    >
      {services.map((service, index) => (
        <ServiceCard key={service.href} service={service} index={index} />
      ))}
    </motion.div>
  );
};

const SERVICES_CAROUSEL_INDEX = "lagom-services-carousel-index";
const SERVICES_CAROUSEL_RESTORE = "lagom-services-carousel-restore";

export const ServiceCarousel = ({ services }: { services: Service[] }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [api, setApi] = React.useState<CarouselApi>();

  React.useEffect(() => {
    if (!api) return;

    const persistIndex = () => {
      sessionStorage.setItem(
        SERVICES_CAROUSEL_INDEX,
        String(api.selectedScrollSnap()),
      );
    };

    const shouldRestore =
      sessionStorage.getItem(SERVICES_CAROUSEL_RESTORE) === "1";
    const saved = Number(sessionStorage.getItem(SERVICES_CAROUSEL_INDEX) ?? "0");

    if (shouldRestore && Number.isFinite(saved) && saved >= 0) {
      api.scrollTo(saved, true);
      sessionStorage.removeItem(SERVICES_CAROUSEL_RESTORE);
    }

    persistIndex();
    api.on("select", persistIndex);
    api.on("reInit", persistIndex);

    return () => {
      api.off("select", persistIndex);
      api.off("reInit", persistIndex);
    };
  }, [api]);

  return (
    <div className="mx-auto w-full max-w-7xl px-0 sm:px-2">
      <Carousel
        ref={ref}
        setApi={setApi}
        opts={{
          align: "start",
          loop: true,
        }}
        className="relative w-full"
      >
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ staggerChildren: 0.1 }}
        >
          <CarouselContent className="-ml-3 sm:-ml-4">
            {services.map((service, index) => (
              <CarouselItem
                key={service.href}
                className="basis-[78%] pl-3 sm:basis-[48%] sm:pl-4 md:basis-[40%] lg:basis-[32%] xl:basis-[24%]"
              >
                <ServiceCard service={service} index={index} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </motion.div>
        <CarouselNext className="hidden border-0 bg-foreground/10 text-foreground hover:bg-foreground/20 md:inline-flex" />
        <CarouselDots
          count={services.length}
          labels={services.map((service) => service.title)}
          label="Hizmet slaytları"
        />
      </Carousel>
    </div>
  );
};

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselDots,
};
