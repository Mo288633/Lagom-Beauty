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
      faqs={[
        {
          question: "Jel manikür ne kadar dayanır?",
          answer:
            "Uygun bakımla genellikle 2–3 hafta parlak ve düzgün kalır. Günlük işler, el kremi kullanımı ve tırnak kenarlarına dikkat etmek dayanıklılığı uzatır.",
        },
        {
          question: "Randevuya nasıl hazırlanmalıyım?",
          answer:
            "Eski jeli kendiniz sökmeyin; tırnak yüzeyini zedeleyebilir. Temiz ellerle gelmeniz yeterli — şekil ve renk seçimini seans başında birlikte netleştiririz.",
        },
        {
          question: "Jel çıkarma işlemi zararlı mı?",
          answer:
            "Doğru teknikle yumuşatılarak çıkarıldığında tırnak yatağı korunur. Sert kazıma veya zorlama önerilmez; bir sonraki seansınızda güvenli çıkarma da yapılabilir.",
        },
      ]}
    />
  );
}
