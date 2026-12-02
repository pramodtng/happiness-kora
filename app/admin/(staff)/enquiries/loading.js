import { AdminTableLoading } from "../AdminTableLoading";

export default function EnquiriesLoading() {
  return (
    <AdminTableLoading
      title="Travel enquiries"
      columns={["Traveller", "Requested tour", "Trip size", "Submitted", "Message", "Status"]}
      minWidth="min-w-[58rem]"
      label="Loading travel enquiries…"
    />
  );
}
