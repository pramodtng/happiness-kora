import { Suspense } from "react";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { getDestinations } from "@/lib/destinations";
import { Destinations } from "./Destinations";

async function PublishedDestinations({ standalone, searchParams }) {
  const [result, params] = await Promise.all([getDestinations(), searchParams]);
  const initialValley = typeof params?.valley === "string" ? params.valley : undefined;
  return <Destinations key={initialValley} standalone={standalone} initialValley={initialValley} {...result} />;
}

export function DestinationSection({ standalone = false, searchParams }) {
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
      <PublishedDestinations standalone={standalone} searchParams={searchParams} />
    </Suspense>
  );
}
