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
      className="journey-finder"
      aria-label="Find a Bhutan tour"
      onSubmit={findJourneys}
    >
      {fields.map(({ name, label, options }) => (
        <label key={name} className="finder-field">
          <span>{label}</span>
          <select name={name}>
            {options.map(([value, caption]) => (
              <option key={value} value={value}>
                {caption}
              </option>
            ))}
          </select>
        </label>
      ))}
      <button className="button" type="submit">
        Find Your Kora <span aria-hidden="true">→</span>
      </button>
    </form>
  );
}
