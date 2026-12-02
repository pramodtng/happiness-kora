import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { getStaffClient } from "@/lib/supabase/staff";
import { DestinationEditor } from "../../DestinationEditor";

export const metadata = { title: "Edit destination" };

export default function EditDestinationPage({ params }) {
  return (
    <Suspense
      fallback={
        <>
          <h1 className="text-4xl sm:text-5xl">Edit destination</h1>
          <div className="panel mt-6 grid min-h-56 place-items-center p-6">
            <LoadingIndicator label="Loading destination…" />
          </div>
        </>
      }
    >
      <DestinationRecord params={params} />
    </Suspense>
  );
}

async function DestinationRecord({ params }) {
  const { supabase } = await getStaffClient();
  if (!supabase) redirect("/admin/login");

  const { id } = await params;
  const { data, error } = await supabase
    .from("destinations")
    .select(
      "id,name,slug,label,description,highlights,best_time,elevation,cover,image_key,published,revision",
    )
    .eq("id", id)
    .maybeSingle();

  if (error?.code === "22P02" || (!error && !data)) notFound();
  if (error) {
    return (
      <>
        <h1 className="text-4xl sm:text-5xl">Edit destination</h1>
        <p role="alert" className="my-4 text-maroon">
          This destination could not be loaded.
        </p>
        <Link
          href="/admin/destinations"
          className="text-sm font-semibold text-teal"
        >
          ← Destinations
        </Link>
      </>
    );
  }

  return <DestinationEditor key={id} destination={data} />;
}
