"use client";

import { useRouter } from "next/navigation";
import { journeyStyles, seasons } from "@/data/travel";
import { useTravel } from "./TravelProvider";

const fields = [
  { name: "style", label: "Journey Style", options: [["", "All Sacred Journeys"], ...journeyStyles] },
  { name: "duration", label: "Duration", options: [["", "Any Length (5–14 Days)"], ["short", "5–7 Days"], ["medium", "8–10 Days"], ["long", "11–14 Days"]] },
  { name: "season", label: "Preferred Season", options: [["", "Year-Round"], ...seasons] },
];

export function JourneyFinder() {
  const router = useRouter();
  const { setFilters } = useTravel();

  function findJourneys(event) {
    event.preventDefault();
    setFilters(Object.fromEntries(new FormData(event.currentTarget)));
    router.push("/tours#journeys");
  }

  return (
    <form className="journey-finder" onSubmit={findJourneys}>
      {fields.map(({ name, label, options }) => (
        <label key={name} className="finder-field">
          <span>{label}</span>
          <select name={name}>
            {options.map(([value, caption]) => <option key={value} value={value}>{caption}</option>)}
          </select>
        </label>
      ))}
      <button className="button" type="submit"><span aria-hidden="true">⌕</span> Find Your Kora</button>
    </form>
  );
}
