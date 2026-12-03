import { Suspense } from "react";
import { Hero } from "@/components/home/Hero";
import { FaqSection } from "@/components/home/FaqSection";
import { DestinationSection } from "@/components/home/DestinationSection";
import { JourneySection } from "@/components/home/JourneySection";
import { BhutanExperiences } from "@/components/home/BhutanExperiences";
import { Spirit } from "@/components/home/Spirit";

export default function Home() {
  return (
    <div className="landing-page">
      <Hero />
      <BhutanExperiences />
      <JourneySection />
      <DestinationSection />
      <Spirit />
      <Suspense fallback={null}>
        <FaqSection />
      </Suspense>
    </div>
  );
}
