import { Suspense } from "react";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { getDestinations } from "@/lib/destinations";
import { Destinations } from "./Destinations";

async function PublishedDestinations({ standalone }) {
  const result = await getDestinations();
  return <Destinations standalone={standalone} {...result} />;
}

export function DestinationSection({ standalone = false }) {
  return (
    <Suspense
      fallback={
        <div
          id="destinations"
          className="section site-container grid min-h-144 place-items-center sm:min-h-168"
        >
          <LoadingIndicator label="Loading destinations…" />
        </div>
      }
    >
      <PublishedDestinations standalone={standalone} />
    </Suspense>
  );
}
