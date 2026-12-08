import { ServiceCarousel } from "@/components/ui/services-card";
import { services } from "@/lib/services";

export default function Services() {
  return (
    <section
      id="services"
      className="relative z-0 overflow-hidden bg-gradient-to-b from-background via-secondary/30 to-background pt-20 pb-20 md:pt-28 md:pb-24 lg:pt-32 lg:pb-28"
      data-testid="section-services"
    >
      <div className="mx-auto max-w-5xl px-7 sm:px-10">
        <h2
          className="mb-10 font-serif text-left text-4xl font-semibold leading-[1.12] tracking-[-0.01em] text-primary sm:mb-14 md:text-5xl lg:text-6xl"
          data-testid="text-services-title"
        >
          Hizmetlerimiz
        </h2>

        <ServiceCarousel services={services} />
      </div>
    </section>
  );
}
