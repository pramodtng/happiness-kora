import { LoadingIndicator } from "@/components/ui/LoadingIndicator";

export default function Loading() {
  return (
    <div className="grid min-h-[55vh] place-items-center px-5 py-16 sm:min-h-[65vh]">
      <LoadingIndicator label="Loading page…" />
    </div>
  );
}
