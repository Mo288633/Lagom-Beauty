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
      reviews={[
        {
          name: "Rana F.",
          initials: "RF",
          quote:
            "Tek seanstan sonra omuzlarım belirgin şekilde rahatladı. Güçlü ama hiç rahatsız etmedi.",
        },
        {
          name: "Hana W.",
          initials: "HW",
          quote:
            "Hafta ortası için mükemmel bir yenilenme. Hızlı, etkili; sırtım hafiflemiş hissederek çıktım.",
        },
      ]}
    />
  );
}
