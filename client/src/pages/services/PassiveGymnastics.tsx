import ServicePage from "./ServicePage";

export default function PassiveGymnastics() {
  return (
    <ServicePage
      title="Pasif Jimnastik"
      whatsappMessage="Merhaba! Pasif jimnastik seansı almak istiyorum. Bu hafta hangi saatler uygun?"
      price="başlayan ₺850"
      duration="45–60 dk"
      image="/generated_images/service-passive-gymnastics.jpg"
      description="Rehberli, destekli hareket. Siz gevşerken terapist vücudu esnetir ve mobilizasyon sağlar — sizin çabanız olmadan hareket kolaylığı artar."
      includes={[
        "Hareketlilik değerlendirmesi ve hedef belirleme",
        "Ana eklemler için destekli esnemeler",
        "Sıkı bölgelerde nazik mobilizasyon",
        "Daha derin gevşeme için nefes yönlendirmesi",
      ]}
      faqs={[
        {
          question: "Pasif jimnastik aktif egzersiz midir?",
          answer:
            "Hayır. Siz gevşerken hareket terapist tarafından desteklenir; zorlayıcı bir antrenman değil, nazik mobilizasyon ve esneklik çalışmasıdır.",
        },
        {
          question: "Masa başı çalışanlar için faydalı mı?",
          answer:
            "Evet. Uzun oturuş sonrası boyun, omuz, kalça ve sırt bölgelerindeki sertliği azaltmaya yardımcı olur; seans sonunda hareket daha rahat hissedilir.",
        },
        {
          question: "Rahatsızlık veya ağrı hisseder miyim?",
          answer:
            "Hareketler sizin sınırınıza göre ayarlanır. Hafif gerilme normaldir; keskin ağrı olursa hemen bildirmeniz yeterlidir — tempo ve açı uyarlanır.",
        },
      ]}
    />
  );
}
