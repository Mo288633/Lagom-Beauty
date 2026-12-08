import ServicePage from "./ServicePage";

export default function LaserHairRemoval() {
  return (
    <ServicePage
      title="Laser Hair Removal"
      whatsappMessage="Hi! I'm interested in laser hair removal. Can we book a consultation or first session?"
      price="from ₺1.500"
      duration="15–60 min"
      image="/generated_images/service-laser-hair-removal.jpg"
      description="A light-based treatment that reduces unwanted hair, so skin stays smoother between visits. Sessions are tailored to the area and your comfort, with clear guidance for lasting results."
      includes={[
        "Consultation & skin/hair assessment",
        "Targeted laser session for chosen area",
        "Cooling & soothing post-care",
        "Treatment plan for progressive reduction",
      ]}
      reviews={[
        {
          name: "Yasmin B.",
          initials: "YB",
          quote:
            "Professional and careful. Each session has been comfortable, and I’m already seeing less regrowth.",
        },
        {
          name: "Dina S.",
          initials: "DS",
          quote:
            "Clear explanations, gentle technique, and results that make the series worth it.",
        },
      ]}
    />
  );
}
