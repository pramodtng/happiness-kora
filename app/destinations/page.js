import { DestinationSection } from "@/components/home/DestinationSection";
import { PageIntro } from "@/components/layout/PageIntro";

export const metadata = {
  title: "Destinations",
  description: "Explore Paro, Thimphu, Punakha, Bumthang, and Phobjikha with Happiness Kora.",
};

export default function DestinationsPage({ searchParams }) {
  return (
    <div>
      <PageIntro
        title="Explore Bhutan’s Sacred Valleys"
        label="Destinations"
        description="From Paro’s cliffside monastery to Phobjikha’s glacial valley, discover where to go and what to see."
        image="paro"
        imageAlt="Paro Taktsang monastery perched above a forested valley"
      />
      <DestinationSection standalone searchParams={searchParams} />
    </div>
  );
}
