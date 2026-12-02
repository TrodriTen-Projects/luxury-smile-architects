import { TreatmentLanding } from "@/components/TreatmentLanding";

export default function SmileDesign() {
  return (
    <TreatmentLanding
      pageId="smileDesign"
      image="/media/images/DI_treatment.jpg"
      pairs={[
        { before: "/media/results/RE_Before.jpeg", after: "/media/results/RE_After.jpeg" },
        { before: "/media/results/DI_Before.jpeg", after: "/media/results/DI_After.jpeg" },
      ]}
    />
  );
}
