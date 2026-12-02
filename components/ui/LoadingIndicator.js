import { BrandMark } from "@/components/layout/Brand";

export function LoadingIndicator({ label }) {
  return (
    <div className="route-loader flex flex-col items-center gap-5 text-center" role="status">
      <div className="relative grid size-[4.5rem] place-items-center" aria-hidden="true">
        <span className="absolute inset-0 rounded-full border-2 border-line border-t-maroon motion-safe:animate-spin" />
        <BrandMark />
      </div>
      <p className="text-sm font-semibold text-muted">{label}</p>
    </div>
  );
}
