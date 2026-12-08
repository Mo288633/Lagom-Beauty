import {
  Droplets,
  Eye,
  HeartPulse,
  PersonStanding,
  Sparkles,
  Waves,
  Zap,
} from "lucide-react";
import type { Service } from "@/components/ui/services-card";

export const services: Service[] = [
  {
    title: "Gel Manicure",
    description:
      "Nails are shaped and cared for, then finished with gel colour that cures to a glossy, long-wearing shine.",
    image: "/generated_images/service-gel-manicure.jpg",
    href: "/services/gel-manicure",
    price: "from ₺800",
    icon: Sparkles,
  },
  {
    title: "Skincare",
    description:
      "Facial care chosen for your skin, from a gentle cleanse through a calming treatment that leaves the face refreshed.",
    image: "/generated_images/service-skincare.jpg",
    href: "/services/skincare",
    price: "from ₺1.200",
    icon: Droplets,
  },
  {
    title: "Lash Lift",
    description:
      "A lift that curls your natural lashes from the root, so the eyes look more open without extensions.",
    image: "/generated_images/service-lash-lift.jpg",
    href: "/services/lash-lift",
    price: "from ₺900",
    icon: Eye,
  },
  {
    title: "Laser Hair Removal",
    description:
      "A light-based treatment that reduces unwanted hair, so skin stays smoother between visits.",
    image: "/generated_images/service-laser-hair-removal.jpg",
    href: "/services/laser-hair-removal",
    price: "from ₺1.500",
    icon: Zap,
  },
  {
    title: "G5 Massage",
    description:
      "A rhythmic machine massage that works into tight muscles and leaves the body feeling lighter.",
    image: "/generated_images/service-g5-massage.webp",
    href: "/services/g5-massage",
    price: "from ₺700",
    icon: Waves,
  },
  {
    title: "Passive Gymnastics",
    description:
      "Guided, assisted movement. You relax while the therapist stretches and mobilises the body.",
    image: "/generated_images/service-passive-gymnastics.jpg",
    href: "/services/passive-gymnastics",
    price: "from ₺850",
    icon: PersonStanding,
  },
  {
    title: "Lymphatic Drainage",
    description:
      "A light, rhythmic massage that encourages fluid movement and eases a heavy, puffy feeling.",
    image: "/generated_images/service-lymphatic-drainage.jpg",
    href: "/services/lymphatic-drainage",
    price: "from ₺950",
    icon: HeartPulse,
  },
];
