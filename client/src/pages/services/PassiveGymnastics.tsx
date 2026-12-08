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
      reviews={[
        {
          name: "Leila C.",
          initials: "LC",
          quote:
            "Hiçbir şey yapmadan daha açık ve esnek hissettim. Şaşırtıcı derecede yenileyici.",
        },
        {
          name: "Sara N.",
          initials: "SN",
          quote:
            "Uzun masa başı günlerinden sonra ideal. Seans sonunda kalça ve sırtım çok daha rahat hareket etti.",
        },
      ]}
    />
  );
}
