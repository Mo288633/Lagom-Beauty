import ServicePage from "./ServicePage";

export default function LashLift() {
  return (
    <ServicePage
      title="Kirpik Lifting"
      whatsappMessage="Merhaba! Kirpik lifting randevusu almak istiyorum. Bu hafta müsaitliğiniz var mı?"
      price="başlayan ₺900"
      duration="45–60 dk"
      image="/generated_images/service-lash-lift.jpg"
      description="Doğal kirpiklerinizi kökten kıvırarak bakışları açan lifting; takma kirpik olmadan yumuşak, kalkık ve bakımı kolay bir görünüm."
      includes={[
        "Kirpik sağlığı kontrolü ve danışmanlık",
        "Kişiye özel kıvrımla kök lifting",
        "Daha belirgin bakış için isteğe bağlı boyama",
        "Bakım seti ve kullanım rehberi",
      ]}
      reviews={[
        {
          name: "Amira K.",
          initials: "AK",
          quote:
            "Kirpik liftinginden sakin atmosfere kadar her şey özenle yapılıyor. Artık dönmek istediğim bir salonum var.",
        },
        {
          name: "Maya T.",
          initials: "MT",
          quote:
            "Kirpiklerim haftalarca doğal kalkık duruyor. Maskara gerekmiyor — ağır takma kirpik de yok.",
        },
      ]}
    />
  );
}
