import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { cn } from "@/lib/utils";

const galleryImages = [
  {
    src: "/generated_images/gallery-storefront-winter.png",
    alt: "Lagom Beauty storefront in winter with snow-covered bushes",
  },
  {
    src: "/generated_images/gallery-lounge.png",
    alt: "Lagom Beauty lounge with navy seating and natural light",
  },
  {
    src: "/generated_images/gallery-nail-station.png",
    alt: "Manicure stations with navy chairs and gold accents",
  },
  {
    src: "/generated_images/gallery-treatment-room.png",
    alt: "Treatment room with skincare equipment and product shelves",
  },
  {
    src: "/generated_images/gallery-team.png",
    alt: "Lagom Beauty team posing together outside the salon",
  },
];

const SPRING = { type: "spring" as const, stiffness: 120, damping: 22, mass: 0.9 };
const MAX_VISIBLE = 3;
const COVER_GAP = 58;
const Y_ROTATE = 52;
const Z_DEPTH = -120;

function clampIndex(index: number, length: number) {
  return ((index % length) + length) % length;
}

function coverStyle(offset: number, prefersReducedMotion: boolean) {
  const abs = Math.abs(offset);
  const side = Math.sign(offset);
  const visible = abs <= MAX_VISIBLE;
  const x = `calc(-50% + ${offset * (prefersReducedMotion ? 72 : COVER_GAP)}%)`;

  if (prefersReducedMotion) {
    return {
      x,
      rotateY: 0,
      z: -abs * 40,
      scale: abs === 0 ? 1 : 0.88,
      opacity: visible ? Math.max(0.4, 1 - abs * 0.26) : 0,
      filter: abs === 0 ? "brightness(1)" : "brightness(0.78)",
    };
  }

  return {
    x,
    rotateY: side * -Y_ROTATE,
    z: abs === 0 ? 72 : Z_DEPTH - abs * 32,
    scale: abs === 0 ? 1 : Math.max(0.74, 1 - abs * 0.075),
    opacity: visible ? Math.max(0, 1 - abs * 0.2) : 0,
    filter:
      abs === 0
        ? "brightness(1.04) saturate(1.05)"
        : `brightness(${Math.max(0.55, 0.9 - abs * 0.1)}) saturate(${Math.max(0.7, 0.95 - abs * 0.08)})`,
  };
}

export function GallerySlider({
  className,
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  const [active, setActive] = useState(0);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement>(null);
  const dragLock = useRef(false);

  const count = galleryImages.length;
  const goTo = useCallback(
    (index: number) => setActive(clampIndex(index, count)),
    [count],
  );
  const goPrev = useCallback(() => goTo(active - 1), [active, goTo]);
  const goNext = useCallback(() => goTo(active + 1), [active, goTo]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goPrev, goNext]);

  const onDragStart = () => {
    dragLock.current = true;
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const width = stageRef.current?.offsetWidth ?? 480;
    const threshold = Math.min(90, width * 0.12);
    const projected = info.offset.x + info.velocity.x * 0.18;

    if (projected < -threshold) goNext();
    else if (projected > threshold) goPrev();

    window.setTimeout(() => {
      dragLock.current = false;
    }, 40);
  };

  const dark = variant === "dark";

  return (
    <div
      ref={stageRef}
      id="gallery"
      className={cn(
        "relative mx-auto h-[min(64vw,360px)] w-full touch-pan-y md:h-[400px] lg:h-[420px]",
        className,
      )}
      style={{ perspective: prefersReducedMotion ? undefined : 1400 }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Salon gallery cover flow"
      data-testid="section-gallery"
    >
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.22}
        dragTransition={{ bounceStiffness: 180, bounceDamping: 22 }}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
      >
        {galleryImages.map((image, index) => {
          let offset = index - active;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;

          const abs = Math.abs(offset);
          const isActive = offset === 0;
          const interactive = abs <= MAX_VISIBLE;

          return (
            <motion.button
              key={image.src}
              type="button"
              aria-label={image.alt}
              aria-current={isActive ? "true" : undefined}
              tabIndex={isActive ? 0 : -1}
              className="absolute left-1/2 top-[8%] h-[84%] w-[min(52vw,240px)] origin-center cursor-grab border-0 bg-transparent p-0 outline-none active:cursor-grabbing md:h-[88%] md:w-[260px] lg:w-[280px]"
              style={{
                transformStyle: "preserve-3d",
                zIndex: 40 - abs * 2,
                pointerEvents: interactive ? "auto" : "none",
              }}
              initial={false}
              animate={coverStyle(offset, prefersReducedMotion)}
              transition={SPRING}
              onClick={() => {
                if (dragLock.current || isActive) return;
                goTo(index);
              }}
            >
              <div
                className={cn(
                  "relative h-full w-full overflow-hidden rounded-[1.5rem] ring-1 transition-[box-shadow] duration-500 sm:rounded-[1.75rem]",
                  isActive
                    ? dark
                      ? "shadow-[0_28px_56px_-18px_rgba(0,0,0,0.55)] ring-brand/40"
                      : "shadow-[0_28px_56px_-18px_rgba(42,33,24,0.42)] ring-primary/30"
                    : dark
                      ? "shadow-[0_16px_36px_-20px_rgba(0,0,0,0.4)] ring-cream/10"
                      : "shadow-[0_16px_36px_-20px_rgba(42,33,24,0.32)] ring-black/8",
                )}
              >
                <img
                  src={image.src}
                  alt=""
                  draggable={false}
                  className="h-full w-full select-none object-cover"
                  loading={abs <= 1 ? "eager" : "lazy"}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0.18)_0%,transparent_42%,rgba(42,33,24,0.12)_100%)]"
                />
              </div>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
