import ServicePage from "./ServicePage";

export default function G5Massage() {
  return (
    <ServicePage
      title="G5 Massage"
      whatsappMessage="Hi! I'd like to book a G5 massage. When do you have openings?"
      price="from ₺700"
      duration="30–45 min"
      image="/generated_images/service-g5-massage.webp"
      description="A rhythmic machine massage that works into tight muscles and leaves the body feeling lighter. Ideal when you want deep release without a heavy manual session."
      includes={[
        "Brief consultation on focus areas",
        "G5 vibration massage for targeted zones",
        "Circulation-boosting rhythmic technique",
        "Light stretch or cool-down as needed",
      ]}
      reviews={[
        {
          name: "Rana F.",
          initials: "RF",
          quote:
            "My shoulders felt noticeably looser after one session. Powerful but never uncomfortable.",
        },
        {
          name: "Hana W.",
          initials: "HW",
          quote:
            "Perfect midweek reset. Quick, effective, and I left feeling lighter through my back.",
        },
      ]}
    />
  );
}
