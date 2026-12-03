import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { getStaffClient } from "@/lib/supabase/staff";
import { ItineraryEditor } from "../../ItineraryEditor";

export const metadata = { title: "Edit itinerary" };

export default function EditItineraryPage({ params }) {
  return (
    <Suspense
      fallback={
        <>
          <h1 className="text-4xl sm:text-5xl">Edit itinerary</h1>
          <div className="panel mt-6 grid min-h-56 place-items-center p-6">
            <LoadingIndicator label="Loading itinerary…" />
          </div>
        </>
      }
    >
      <ItineraryRecord params={params} />
    </Suspense>
  );
}

async function ItineraryRecord({ params }) {
  const { supabase } = await getStaffClient();
  if (!supabase) redirect("/admin/login");

  const { id } = await params;
  const { data, error } = await supabase
    .from("itineraries")
    .select(
      "id,title,slug,categories,description,highlights,duration,image,published,revision",
    )
    .eq("id", id)
    .maybeSingle();

  if (error?.code === "22P02" || (!error && !data)) notFound();
  if (error) {
    return (
      <>
        <h1 className="text-4xl sm:text-5xl">Edit itinerary</h1>
        <p role="alert" className="my-4 text-maroon">
          This itinerary could not be loaded.
        </p>
        <Link
          href="/admin/itineraries"
          className="text-sm font-semibold text-teal"
        >
          ← Itineraries
        </Link>
      </>
    );
  }

  return <ItineraryEditor key={id} itinerary={data} />;
}
