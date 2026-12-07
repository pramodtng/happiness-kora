import { Suspense } from "react";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { getItineraries } from "@/lib/itineraries";
import { Journeys } from "./Journeys";

async function PublishedJourneys({ standalone }) {
  const { itineraries, unavailable } = await getItineraries();
  return (
    <Journeys
      standalone={standalone}
      journeys={itineraries}
      unavailable={unavailable}
    />
  );
}

export function JourneySection({ standalone = false }) {
  return (
    <Suspense
      fallback={
        <div
          id="journeys"
          className="section site-container grid min-h-112 place-items-center"
        >
          <LoadingIndicator label="Loading curated tours…" />
        </div>
      }
    >
      <PublishedJourneys standalone={standalone} />
    </Suspense>
  );
}
