import { AdminTableLoading } from "../AdminTableLoading";

export default function DestinationsLoading() {
  return (
    <AdminTableLoading
      title="Destinations"
      addLabel="Add destination"
      columns={["Destination", "Photos", "Status", "Actions"]}
      minWidth="min-w-lg"
      label="Loading destinations…"
    />
  );
}
