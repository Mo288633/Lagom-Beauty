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
      faqs={[
        {
          question: "Kaç seans gerekir?",
          answer:
            "Bölgeye, tüy rengine ve yoğunluğa göre genellikle 6–8 seans planlanır. Sonuçlar aşamalıdır; aralıklar danışmanlıkta netleştirilir.",
        },
        {
          question: "Seans öncesi nelere dikkat etmeliyim?",
          answer:
            "İşlemden 24–48 saat önce bölgeyi jilet ile tıraş edin; ağda veya epilatör kullanmayın. Yoğun güneşlenme ve solaryumdan kaçının.",
        },
        {
          question: "Acı verir mi?",
          answer:
            "Hafif bir ısı veya lastik çarpma hissi olabilir. Soğutma ve ayarlarla konfor artırılır; çoğu kişi seansları rahat tolere eder.",
        },
      ]}
    />
  );
}
