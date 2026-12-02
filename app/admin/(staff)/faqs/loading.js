import { AdminTableLoading } from "../AdminTableLoading";

export default function FaqsLoading() {
  return (
    <AdminTableLoading
      title="FAQs"
      addLabel="Add FAQ"
      columns={["Question", "Status", "Actions"]}
      minWidth="min-w-[28rem]"
      label="Loading FAQs…"
    />
  );
}
