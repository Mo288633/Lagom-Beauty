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
      faqs={[
        {
          question: "Kirpik lifting ne kadar sürer?",
          answer:
            "Doğal kirpik döngüsüne bağlı olarak genellikle 6–8 hafta etkisini korur. Düzenli bakım ve yumuşak temizlik sonucu uzatır.",
        },
        {
          question: "İşlem sonrası neler yapmamalıyım?",
          answer:
            "İlk 24 saatte su, buhar, sauna ve yağ bazlı ürünlerden uzak durun. Kirpikleri ovuşturmayın; verilen bakım yağlarını önerildiği şekilde kullanın.",
        },
        {
          question: "Takma kirpik veya maskara kullanabilir miyim?",
          answer:
            "Lifting sonrası ağır takma kirpik önerilmez. Gerekirse su bazlı, yağsız maskara tercih edin; yağ içeren ürünler kıvrımı erken açabilir.",
        },
      ]}
    />
  );
}
