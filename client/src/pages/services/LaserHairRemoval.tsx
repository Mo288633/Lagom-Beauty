import ServicePage from "./ServicePage";

export default function LaserHairRemoval() {
  return (
    <ServicePage
      title="Lazer Epilasyon"
      whatsappMessage="Merhaba! Lazer epilasyonla ilgileniyorum. Danışmanlık veya ilk seans için randevu alabilir miyiz?"
      price="başlayan ₺1.500"
      duration="15–60 dk"
      image="/generated_images/service-laser-hair-removal.jpg"
      description="İstenmeyen tüyleri azaltan ışık tabanlı uygulama; seanslar arasında cilt daha pürüzsüz kalır. Bölgeye ve konforunuza göre uyarlanır, kalıcı sonuç için net rehberlik sunulur."
      includes={[
        "Danışmanlık ile cilt ve tüy değerlendirmesi",
        "Seçilen bölgeye hedefli lazer seansı",
        "Soğutma ve yatıştırıcı sonrası bakım",
        "Aşamalı azalma için tedavi planı",
      ]}
      reviews={[
        {
          name: "Yasmin B.",
          initials: "YB",
          quote:
            "Profesyonel ve dikkatli. Her seans rahat geçiyor; yeniden çıkışlar şimdiden azaldı.",
        },
        {
          name: "Dina S.",
          initials: "DS",
          quote:
            "Açık açıklamalar, nazik teknik ve seriyi değerli kılan sonuçlar.",
        },
      ]}
    />
  );
}
