import ServicePage from "./ServicePage";

export default function GelManicure() {
  return (
    <ServicePage
      title="Gel Manicure"
      whatsappMessage="Hi! I'd like to book a gel manicure. Could you share the next available times?"
      price="from ₺800"
      duration="45–60 min"
      image="/generated_images/service-gel-manicure.jpg"
      description="Nails are shaped and cared for, then finished with gel colour that cures to a glossy, long-wearing shine. A calm, precise treatment that leaves hands looking polished for weeks."
      includes={[
        "Nail shaping, cuticle care & hand prep",
        "Gel colour application with UV/LED cure",
        "Cuticle oil finish & lasting shine",
        "Aftercare tips for longer wear",
      ]}
      reviews={[
        {
          name: "Elena M.",
          initials: "EM",
          quote:
            "Every visit feels unhurried. My gel manicure lasted beautifully, and the space itself is so calm I leave feeling reset.",
        },
        {
          name: "Nora A.",
          initials: "NA",
          quote:
            "Clean lines, perfect finish, and the colour held through a full two weeks. Exactly what I wanted.",
        },
      ]}
    />
  );
}
