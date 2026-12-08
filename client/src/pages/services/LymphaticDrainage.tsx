import ServicePage from "./ServicePage";

export default function LymphaticDrainage() {
  return (
    <ServicePage
      title="Lenf Drenajı"
      whatsappMessage="Merhaba! Lenf drenajı masajı randevusu almak istiyorum. Yakın zamanda müsaitliğiniz var mı?"
      price="başlayan ₺950"
      duration="60–75 dk"
      image="/generated_images/service-lymphatic-drainage.jpg"
      description="Sıvı dolaşımını destekleyen hafif, ritmik masaj; ağır ve şişkin hissi yatıştırır. Yumuşak baskı, düzenli ritim — sizi daha hafif ve sakin bırakmak için tasarlandı."
      includes={[
        "Odak bölgeler ve şikayetler için danışmanlık",
        "Nazik lenfatik masaj sekansı",
        "İhtiyaca göre yüz, boyun veya vücut çalışması",
        "Nemlenme ve sonrası bakım rehberi",
      ]}
      faqs={[
        {
          question: "Lenf drenajı ne zaman tercih edilir?",
          answer:
            "Şişkinlik, seyahat sonrası ağırlık hissi veya yüz/vücutta hafif ödem şikayetlerinde sık tercih edilir. Yumuşak baskı ile dolaşımı desteklemeyi hedefler.",
        },
        {
          question: "Seans sonrası nasıl hissederim?",
          answer:
            "Çoğu kişi daha hafif ve sakin hisseder. Bol su içmek önerilir; aynı gün ağır egzersiz veya alkol yerine dinlenme tercih edilir.",
        },
        {
          question: "Ne sıklıkla yaptırmalıyım?",
          answer:
            "İlk dönemde haftada 1 seans, ardından ihtiyaca göre 2–4 haftada bir sürdürülebilir. Hedefinize göre planı birlikte oluştururuz.",
        },
      ]}
    />
  );
}
