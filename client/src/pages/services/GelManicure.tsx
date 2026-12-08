import ServicePage from "./ServicePage";

export default function GelManicure() {
  return (
    <ServicePage
      title="Jel Manikür"
      whatsappMessage="Merhaba! Jel manikür randevusu almak istiyorum. Müsait saatlerinizi paylaşabilir misiniz?"
      price="başlayan ₺800"
      duration="45–60 dk"
      image="/generated_images/service-gel-manicure.jpg"
      description="Tırnaklar şekillendirilip bakımı yapılır; ardından UV/LED ile sertleşen, parlak ve uzun ömürlü jel renk uygulanır. Ellerinizi haftalarca bakımlı gösteren sakin ve özenli bir uygulama."
      includes={[
        "Tırnak şekillendirme, kutikül bakımı ve el hazırlığı",
        "UV/LED ile jel renk uygulaması",
        "Kutikül yağı ile bitiş ve kalıcı parlaklık",
        "Daha uzun dayanıklılık için bakım önerileri",
      ]}
      reviews={[
        {
          name: "Elena M.",
          initials: "EM",
          quote:
            "Her ziyaret acele edilmeden geçiyor. Jel manikürüm çok güzel dayandı; mekân o kadar sakin ki çıkarken kendimi yenilenmiş hissediyorum.",
        },
        {
          name: "Nora A.",
          initials: "NA",
          quote:
            "Temiz çizgiler, kusursuz bitiş ve renk tam iki hafta dayandı. Tam istediğim gibiydi.",
        },
      ]}
    />
  );
}
