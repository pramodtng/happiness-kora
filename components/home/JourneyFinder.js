"use client";

import { useRouter } from "next/navigation";
import { journeyDurations, journeyStyles } from "@/data/travel";

const fields = [
  {
    name: "style",
    label: "Journey style",
    options: [["", "All journeys"], ...journeyStyles],
  },
  {
    name: "duration",
    label: "Duration",
    options: [["", "Any length"], ...journeyDurations],
  },
];

export function JourneyFinder() {
  const router = useRouter();

  function findJourneys(event) {
    event.preventDefault();
    const query = new URLSearchParams();
    for (const [name, value] of new FormData(event.currentTarget)) {
      if (value) query.set(name, value);
    }
    router.push(`/tours${query.size ? `?${query}` : ""}#journeys`);
  }

  return (
    <form
      className="mb-6 grid grid-cols-2 items-end gap-3 text-ink sm:mb-8 sm:grid-cols-[minmax(0,16rem)_minmax(0,12rem)_auto] sm:justify-start"
      aria-label="Find a Bhutan tour"
      onSubmit={findJourneys}
    >
      {fields.map(({ name, label, options }) => (
        <label key={name} className="grid min-w-0 gap-1.5 text-sm font-semibold">
          <span>{label}</span>
          <select name={name} className="h-11 w-full min-w-0 rounded-md border border-line bg-surface px-2 font-normal focus-visible:outline-teal sm:px-3">
            {options.map(([value, caption]) => (
              <option key={value} value={value}>
                {caption}
              </option>
            ))}
          </select>
        </label>
      ))}
      <button className="button col-span-2 rounded-md py-2 text-sm shadow-none sm:col-span-1" type="submit">
        Find tours <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
