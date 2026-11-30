import { TripEstimator } from "@/components/home/TripEstimator";
import { PageIntro } from "@/components/layout/PageIntro";

export const metadata = {
  title: "Trip Cost & SDF Estimator",
  description: "Estimate private land package costs, visa fees, and Bhutan’s Sustainable Development Fee.",
};

export default function TripEstimatorPage() {
  return (
    <>
      <PageIntro
        title="Plan Your Bhutan Trip"
        label="Trip Estimator"
        description="Set the length of your stay and the number of travelers to see a cost breakdown."
        image="punakha"
        imageAlt="Punakha Dzong beside the river"
      />
      <TripEstimator />
    </>
  );
}
