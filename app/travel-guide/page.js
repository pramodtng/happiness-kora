import { TravelGuide } from "@/components/home/SpiritAndGuide";
import { PageIntro } from "@/components/layout/PageIntro";

export const metadata = {
  title: "Bhutan Travel Guide",
  description: "Prepare for a Bhutan trip with visa resources, seasonal planning, and guidance for visiting sacred sites.",
};

export default function TravelGuidePage() {
  return (
    <>
      <PageIntro
        title="Bhutan Travel Guide"
        label="Travel Guide"
        description="Find the official entry guidance and practical tips to plan your visit."
        image="phobjikha"
        imageAlt="Clouds gathering above Bhutan’s Phobjikha Valley"
      />
      <TravelGuide standalone />
    </>
  );
}
