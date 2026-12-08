import ServicePage from "./ServicePage";

export default function LashLift() {
  return (
    <ServicePage
      title="Lash Lift"
      whatsappMessage="Hi! I'd like to book a lash lift. Do you have availability this week?"
      price="from ₺900"
      duration="45–60 min"
      image="/generated_images/service-lash-lift.jpg"
      description="A lift that curls your natural lashes from the root, so the eyes look more open without extensions. Soft, lifted, and low-maintenance — perfect for everyday polish."
      includes={[
        "Lash health check & consultation",
        "Root lift with customised curl",
        "Optional tint for deeper definition",
        "Aftercare kit & wear guidance",
      ]}
      reviews={[
        {
          name: "Amira K.",
          initials: "AK",
          quote:
            "From the lash lift to the quiet atmosphere, everything is done with care. I finally have a salon I look forward to returning to.",
        },
        {
          name: "Maya T.",
          initials: "MT",
          quote:
            "My lashes look naturally lifted for weeks. No mascara needed — and no heavy extensions.",
        },
      ]}
    />
  );
}
