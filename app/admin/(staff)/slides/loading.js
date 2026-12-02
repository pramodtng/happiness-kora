import { AdminTableLoading } from "../AdminTableLoading";

export default function SlidesLoading() {
  return (
    <AdminTableLoading
      title="Landing slider"
      description="Published slides appear on the homepage in display order."
      addLabel="Add slide"
      columns={["Slide", "Order", "Status", "Actions"]}
      minWidth="min-w-[34rem]"
      label="Loading slides…"
    />
  );
}
