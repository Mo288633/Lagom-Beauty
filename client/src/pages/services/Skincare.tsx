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
      faqs={[
        {
          question: "Hangi sıklıkla cilt bakımı yaptırmalıyım?",
          answer:
            "Çoğu kişi için 4–6 haftada bir yeterlidir. Cilt tipinize, mevsime ve hedeflerinize göre aralığı birlikte netleştiririz.",
        },
        {
          question: "Hassas cildim için uygun mu?",
          answer:
            "Evet. Seans başında cilt değerlendirmesi yapılır; peeling ve aktifler cildinizin toleransına göre seçilir. Kızarıklık veya tahriş riski mümkün olduğunca düşük tutulur.",
        },
        {
          question: "Bakımdan sonra nelere dikkat etmeliyim?",
          answer:
            "İlk 24 saatte yoğun peeling, yeni asit ürünler ve uzun güneş maruziyetinden kaçının. Nemlendirici ve SPF kullanımı önerilir; detaylı bakım planını seans sonunda paylaşıyoruz.",
        },
      ]}
    />
  );
}
