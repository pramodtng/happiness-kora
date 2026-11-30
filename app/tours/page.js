import { Journeys } from "@/components/home/Journeys";
import { PageIntro } from "@/components/layout/PageIntro";

export const metadata = {
  title: "Curated Tours",
  description: "Compare Bhutan itineraries by journey style, duration, and difficulty.",
};

export default function ToursPage() {
  return (
    <>
      <PageIntro
        title="Curated Journeys & Sacred Koras"
        label="Curated Tours"
        description="Compare monastery pilgrimages, cultural journeys, Himalayan treks, and festival itineraries."
        image="druk"
        imageAlt="A chorten and prayer flags on the Druk Path"
      />
      <Journeys standalone />
    </>
  );
}
