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
    title: "Jel Manikür",
    description:
      "Tırnaklar şekillendirilip bakımı yapılır; ardından UV/LED ile sertleşen, parlak ve uzun ömürlü jel renk uygulanır.",
    image: "/generated_images/service-gel-manicure.jpg",
    href: "/services/gel-manicure",
    price: "başlayan ₺800",
    icon: Sparkles,
  },
  {
    title: "Cilt Bakımı",
    description:
      "Cildinize özel yüz bakımı: nazik temizlemeden yatıştırıcı bakıma kadar yüzü ferah bırakır.",
    image: "/generated_images/service-skincare.jpg",
    href: "/services/skincare",
    price: "başlayan ₺1.200",
    icon: Droplets,
  },
  {
    title: "Kirpik Lifting",
    description:
      "Doğal kirpiklerinizi kökten kıvırarak bakışları açan lifting; takma kirpik olmadan ferah bir görünüm.",
    image: "/generated_images/service-lash-lift.jpg",
    href: "/services/lash-lift",
    price: "başlayan ₺900",
    icon: Eye,
  },
  {
    title: "Lazer Epilasyon",
    description:
      "İstenmeyen tüyleri azaltan ışık tabanlı uygulama; seanslar arasında cilt daha pürüzsüz kalır.",
    image: "/generated_images/service-laser-hair-removal.jpg",
    href: "/services/laser-hair-removal",
    price: "başlayan ₺1.500",
    icon: Zap,
  },
  {
    title: "G5 Masaj",
    description:
      "Sıkı kaslara ritmik cihaz masajı; vücudu daha hafif ve rahat hissettirir.",
    image: "/generated_images/service-g5-massage.webp",
    href: "/services/g5-massage",
    price: "başlayan ₺700",
    icon: Waves,
  },
  {
    title: "Pasif Jimnastik",
    description:
      "Rehberli, destekli hareket. Siz gevşerken terapist vücudu esnetir ve mobilizasyon sağlar.",
    image: "/generated_images/service-passive-gymnastics.jpg",
    href: "/services/passive-gymnastics",
    price: "başlayan ₺850",
    icon: PersonStanding,
  },
  {
    title: "Lenf Drenajı",
    description:
      "Sıvı dolaşımını destekleyen hafif, ritmik masaj; ağır ve şişkin hissi yatıştırır.",
    image: "/generated_images/service-lymphatic-drainage.jpg",
    href: "/services/lymphatic-drainage",
    price: "başlayan ₺950",
    icon: HeartPulse,
  },
];
