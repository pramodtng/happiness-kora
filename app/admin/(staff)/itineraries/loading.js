import { AdminTableLoading } from "../AdminTableLoading";

export default function ItinerariesLoading() {
  return (
    <AdminTableLoading
      title="Itineraries"
      addLabel="Add itinerary"
      columns={["Itinerary", "Photos", "Status", "Actions"]}
      minWidth="min-w-[32rem]"
      label="Loading itineraries…"
    />
  );
}
