import ServicePage from "./ServicePage";

export default function G5Massage() {
  return (
    <ServicePage
      title="G5 Masaj"
      whatsappMessage="Merhaba! G5 masaj randevusu almak istiyorum. Müsait saatleriniz neler?"
      price="başlayan ₺700"
      duration="30–45 dk"
      image="/generated_images/service-g5-massage.webp"
      description="Sıkı kaslara ritmik cihaz masajı; vücudu daha hafif ve rahat hissettirir. Ağır manuel seans istemeden derin gevşeme arayanlar için ideal."
      includes={[
        "Odak bölgeleri için kısa danışmanlık",
        "Hedef bölgelere G5 titreşim masajı",
        "Dolaşımı destekleyen ritmik teknik",
        "Gerektiğinde hafif esneme veya soğuma",
      ]}
      faqs={[
        {
          question: "G5 masaj ne işe yarar?",
          answer:
            "Titreşimli cihazla kas sertliğini yumuşatır, dolaşımı destekler ve özellikle sırt, boyun, bacak gibi bölgelerde hafiflik hissi bırakır.",
        },
        {
          question: "Kimler için uygun değil?",
          answer:
            "Açık yarası, aktif enfeksiyonu veya doktor kısıtlaması olanlarda uygulanmaz. Hamilelikte veya özel sağlık durumunda önce danışmanlık önerilir.",
        },
        {
          question: "Ne sıklıkla yaptırabilirim?",
          answer:
            "Yoğun tempo veya spor sonrası için haftada 1–2 kez tercih edilebilir. İlk seans sonrası vücudunuzun yanıtına göre aralık birlikte ayarlanır.",
        },
      ]}
    />
  );
}
