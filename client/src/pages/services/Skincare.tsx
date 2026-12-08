import ServicePage from "./ServicePage";

export default function Skincare() {
  return (
    <ServicePage
      title="Cilt Bakımı"
      whatsappMessage="Merhaba! Cilt bakımı randevusu almak istiyorum. Cildim için hangi uygulamaları önerirsiniz?"
      price="başlayan ₺1.200"
      duration="60–75 dk"
      image="/generated_images/service-skincare.jpg"
      description="Cildinize özel yüz bakımı: nazik temizlemeden yatıştırıcı bakıma kadar yüzü ferah bırakır. O gün cildinizin ihtiyacına göre, acele etmeden ve özenle planlanır."
      includes={[
        "Cilt değerlendirmesi ve ürün seçimi",
        "Derin temizlik, peeling ve gerektiğinde ekstraksiyon",
        "Özel maske ve hedefli serumlar",
        "Nemlendirici bitiş ve SPF rehberliği",
      ]}
      reviews={[
        {
          name: "Sofia R.",
          initials: "SR",
          quote:
            "Cilt bakımı düşünceli ve hassastı. Aynı gün cildim daha net göründü, hiçbir sert his bırakmadı.",
        },
        {
          name: "Layla H.",
          initials: "LH",
          quote:
            "Nazik ama etkili. Cildim günlerce sakin ve nemli kaldı — bir sonraki randevumu şimdiden aldım.",
        },
      ]}
    />
  );
}
