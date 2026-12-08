import ServicePage from "./ServicePage";

export default function Skincare() {
  return (
    <ServicePage
      title="Skincare"
      whatsappMessage="Hi! I'd like to book a skincare facial. What treatments do you recommend for my skin?"
      price="from ₺1.200"
      duration="60–75 min"
      image="/generated_images/service-skincare.jpg"
      description="Facial care chosen for your skin, from a gentle cleanse through a calming treatment that leaves the face refreshed. Thoughtful, unhurried, and tailored to how your skin feels that day."
      includes={[
        "Skin assessment & product selection",
        "Deep cleanse, exfoliation & extraction as needed",
        "Custom mask & targeted serums",
        "Hydrating finish with SPF guidance",
      ]}
      reviews={[
        {
          name: "Sofia R.",
          initials: "SR",
          quote:
            "The skincare treatment was thoughtful and precise. My skin looked clearer the same day, without any harsh after-feel.",
        },
        {
          name: "Layla H.",
          initials: "LH",
          quote:
            "Gentle but effective. My skin felt calm and hydrated for days after — I already booked my next visit.",
        },
      ]}
    />
  );
}
