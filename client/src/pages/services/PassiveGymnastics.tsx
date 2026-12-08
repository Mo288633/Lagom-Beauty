import ServicePage from "./ServicePage";

export default function PassiveGymnastics() {
  return (
    <ServicePage
      title="Passive Gymnastics"
      whatsappMessage="Hi! I'd like to book a passive gymnastics session. What times work this week?"
      price="from ₺850"
      duration="45–60 min"
      image="/generated_images/service-passive-gymnastics.jpg"
      description="Guided, assisted movement. You relax while the therapist stretches and mobilises the body — improving ease of motion without effort on your part."
      includes={[
        "Mobility assessment & goal setting",
        "Assisted stretches for key joints",
        "Gentle mobilisation of tight areas",
        "Breathing cues for deeper release",
      ]}
      reviews={[
        {
          name: "Leila C.",
          initials: "LC",
          quote:
            "I felt more open and flexible afterwards without doing any work myself. Surprisingly restorative.",
        },
        {
          name: "Sara N.",
          initials: "SN",
          quote:
            "Ideal after long desk days. My hips and back moved more freely by the end of the session.",
        },
      ]}
    />
  );
}
