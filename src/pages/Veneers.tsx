import { TreatmentLanding } from "@/components/TreatmentLanding";

export default function Veneers() {
  return (
    <TreatmentLanding
      pageId="veneers"
      image="/media/images/smile-03.jpg"
      pairs={[
        { before: "/media/results/PO_Before.jpeg", after: "/media/results/PO_After.jpeg" },
        { before: "/media/results/DI_Before.jpeg", after: "/media/results/DI_After.jpeg" },
      ]}
    />
  );
}
