import { TravelGuide } from "@/components/home/TravelGuide";

export const metadata = {
  title: "Bhutan Travel Guide",
  description: "Prepare for a Bhutan trip with visa resources, seasonal planning, and guidance for visiting sacred sites.",
};

export default function TravelGuidePage() {
  return (
    <div>
      <TravelGuide standalone />
    </div>
  );
}
