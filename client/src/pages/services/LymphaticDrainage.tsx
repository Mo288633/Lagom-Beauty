import ServicePage from "./ServicePage";

export default function LymphaticDrainage() {
  return (
    <ServicePage
      title="Lymphatic Drainage"
      whatsappMessage="Hi! I'd like to book a lymphatic drainage massage. Are you available soon?"
      price="from ₺950"
      duration="60–75 min"
      image="/generated_images/service-lymphatic-drainage.jpg"
      description="A light, rhythmic massage that encourages fluid movement and eases a heavy, puffy feeling. Soft pressure, steady rhythm — designed to leave you lighter and calmer."
      includes={[
        "Consultation for focus areas & concerns",
        "Gentle lymphatic massage sequence",
        "Attention to face, neck, or body as needed",
        "Hydration & aftercare guidance",
      ]}
      reviews={[
        {
          name: "Farah M.",
          initials: "FM",
          quote:
            "My face looked less puffy the same evening. Soft technique, deeply relaxing atmosphere.",
        },
        {
          name: "Olivia P.",
          initials: "OP",
          quote:
            "I booked for post-travel swelling and left feeling lighter. Will make this a regular ritual.",
        },
      ]}
    />
  );
}
