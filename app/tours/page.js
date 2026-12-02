import { JourneySection } from "@/components/home/JourneySection";
import { PageIntro } from "@/components/layout/PageIntro";

export const metadata = {
  title: "Curated Tours",
  description: "Compare Bhutan itineraries by journey style and duration.",
};

export default function ToursPage() {
  return (
    <div>
      <PageIntro
        title="Curated Journeys & Sacred Koras"
        label="Curated Tours"
        description="Compare monastery pilgrimages, cultural journeys, Himalayan treks, and festival itineraries."
        image="druk"
        imageAlt="A chorten and prayer flags on the Druk Path"
      />
      <JourneySection standalone />
    </div>
  );
}
