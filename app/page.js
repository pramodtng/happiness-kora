import { Hero } from "@/components/home/Hero";
import { Destinations } from "@/components/home/Destinations";
import { Journeys } from "@/components/home/Journeys";
import { TripEstimator } from "@/components/home/TripEstimator";
import { Spirit, TravelGuide } from "@/components/home/SpiritAndGuide";

export default function Home() {
  return (
    <>
      <Hero />
      <Destinations />
      <Journeys />
      <TripEstimator />
      <Spirit />
      <TravelGuide />
    </>
  );
}
