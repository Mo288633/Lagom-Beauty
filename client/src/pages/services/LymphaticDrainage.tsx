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
      reviews={[
        {
          name: "Farah M.",
          initials: "FM",
          quote:
            "Aynı akşam yüzüm daha az şişkin görünüyordu. Yumuşak teknik, derinlemesine rahatlatıcı atmosfer.",
        },
        {
          name: "Olivia P.",
          initials: "OP",
          quote:
            "Seyahat sonrası şişkinlik için geldim, daha hafif hissederek çıktım. Düzenli ritüelim olacak.",
        },
      ]}
    />
  );
}
