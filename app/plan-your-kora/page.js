import { randomUUID } from "node:crypto";
import { Suspense } from "react";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { PageIntro } from "@/components/layout/PageIntro";
import { EnquiryForm } from "@/components/travel/EnquiryForm";
import { getItineraries } from "@/lib/itineraries";

export const metadata = {
  title: "Plan Your Kora",
  description:
    "Send Happiness Kora your trip details and questions about touring Bhutan.",
};

async function PublishedEnquiryForm() {
  const { itineraries } = await getItineraries();
  return (
    <EnquiryForm
      attemptId={randomUUID()}
      journeys={itineraries.map(({ id, title, nights }) => ({
        id,
        title,
        nights,
      }))}
    />
  );
}

export default function EnquiryPage() {
  return (
    <>
      <PageIntro
        title="Plan Your Kora"
        label="Trip enquiry"
        description="Tell us who’s traveling, how long you’d like to stay, and what you want to experience in Bhutan."
        image="punakha"
        imageAlt="Punakha Dzong beside the river"
      />
      <Suspense
        fallback={
          <div className="section site-container">
            <LoadingIndicator label="Loading enquiry form…" />
          </div>
        }
      >
        <PublishedEnquiryForm />
      </Suspense>
    </>
  );
}
