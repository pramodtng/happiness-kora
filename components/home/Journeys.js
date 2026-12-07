"use client";

import { CmsImage } from "@/components/ui/CmsImage";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FiArrowRight } from "react-icons/fi";
import { Reveal } from "@/components/ui/ScrollMotion";
import { journeyDurations, journeyStyles } from "@/data/travel";
import { defaultFilters, filterJourneys } from "@/utils/travel.mjs";
import { JourneyFinder } from "./JourneyFinder";

const labels = Object.fromEntries(journeyStyles);

function JourneyCard({ journey, standalone, filterQuery }) {
  const category = journey.category || labels[journey.style];
  const duration = journey.duration || "Ask about duration";
  const itineraryLink = (
    <Link
      className={standalone
        ? "flex min-h-14 items-center justify-between gap-3 border-t border-line/70 bg-paper/60 px-5 py-3 text-sm font-semibold text-maroon transition-colors hover:bg-maroon/10 focus-visible:-outline-offset-4 motion-reduce:transition-none sm:px-6"
        : "editorial-link whitespace-nowrap"}
      href={`/tours/${journey.id}${filterQuery ? `?${filterQuery}` : ""}`}
      aria-label={`View itinerary for ${journey.title}`}
    >
      <span>View itinerary</span>
      <FiArrowRight aria-hidden="true" size={17} className="shrink-0" />
    </Link>
  );

  return (
    <article
      className={
        standalone
          ? "panel flex flex-col rounded-2xl transition-colors hover:border-maroon/35 focus-within:border-maroon/35 motion-reduce:transition-none"
          : "grid gap-3 py-5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:items-center sm:gap-x-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-x-8"
      }
    >
      <div
        className={`relative overflow-hidden ${standalone ? "aspect-16/10 bg-paper" : "aspect-[1.7] rounded-lg"}`}
      >
        <CmsImage
          className="object-cover"
          src={journey.imageUrl ?? `/images/${journey.image}.webp`}
          srcSet={journey.imageSrcSet}
          alt={journey.imageAlt}
          fill
          sizes={
            standalone
              ? "(max-width: 600px) 100vw, (max-width: 1050px) 50vw, 33vw"
              : "(max-width: 639px) 100vw, (max-width: 1023px) 224px, 256px"
          }
          unoptimized={Boolean(journey.imageUrl)}
        />
      </div>
      <div className={standalone ? "grow p-5 sm:p-6" : "min-w-0"}>
        <h3
          className={`leading-tight ${standalone ? "text-pretty text-[1.8rem]" : "text-[1.85rem]"}`}
        >
          {journey.title}
        </h3>
        {standalone && journey.highlights.length > 0 ? (
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {journey.highlights.slice(0, 3).map((highlight) => (
              <li key={highlight} className="flex gap-2">
                <span aria-hidden="true" className="text-teal">
                  ✓
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        ) : (
          <p className="description mt-2 line-clamp-2 text-sm lg:text-[.95rem]">
            {journey.description}
          </p>
        )}
        {!standalone && <div className="mt-1">{itineraryLink}</div>}
      </div>
      {standalone && itineraryLink}
    </article>
  );
}

export function Journeys({
  journeys,
  standalone = false,
  unavailable = false,
}) {
  const searchParams = useSearchParams();
  const filters = {
    style:
      journeyStyles.find(
        ([value]) => value === searchParams.get("style"),
      )?.[0] ?? "",
    duration:
      journeyDurations.find(
        ([value]) => value === searchParams.get("duration"),
      )?.[0] ?? "",
  };
  const results = standalone
    ? filterJourneys(journeys, filters)
    : journeys.slice(0, 3);
  const filterQuery = standalone
    ? new URLSearchParams(
        Object.entries(filters).filter(([, value]) => value),
      ).toString()
    : "";

  function setFilters(nextFilters) {
    const url = new URL(window.location.href);
    for (const [name, value] of Object.entries(nextFilters)) {
      if (value) url.searchParams.set(name, value);
      else url.searchParams.delete(name);
    }
    window.history.replaceState(null, "", url);
  }

  return (
    <section
      className={standalone ? "section patterned" : "section home-journeys"}
      id="journeys"
      aria-labelledby="journeys-title"
      tabIndex={-1}
    >
      <div className="site-container">
        <Reveal
          className={standalone ? "section-intro split-intro" : "section-intro"}
        >
          <div>
            <p className="eyebrow red">
              {standalone ? "Handcrafted Itineraries" : "Curated tours"}
            </p>
            <h2 id="journeys-title">
              {standalone ? "Find an itinerary" : "Journeys through Bhutan"}
            </h2>
          </div>
          <p
            className={
              standalone
                ? undefined
                : "mt-3 max-w-[48ch] text-pretty sm:text-base"
            }
          >
            {standalone
              ? "Filter by journey style and duration, then open an itinerary to see the trip details."
              : "Choose a journey style and duration to find a tour that fits your plans."}
          </p>
        </Reveal>
        {!standalone && results.length > 0 && <JourneyFinder />}
        {standalone && (
          <div className="mb-6 flex flex-wrap items-end gap-x-5 gap-y-3">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter journeys by style"
            >
              <button
                className="pill"
                type="button"
                aria-pressed={!filters.style}
                onClick={() => setFilters({ style: "" })}
              >
                All categories
              </button>
              {journeyStyles.map(([style, label]) => (
                <button
                  key={style}
                  className="pill"
                  type="button"
                  aria-pressed={filters.style === style}
                  onClick={() => setFilters({ style })}
                >
                  {label}
                </button>
              ))}
            </div>
            <label className="grid gap-1 text-xs font-semibold text-muted">
              Duration
              <select
                value={filters.duration}
                onChange={(event) =>
                  setFilters({ duration: event.target.value })
                }
                className="min-h-11 rounded-xl border border-line bg-surface px-3 text-sm text-ink"
              >
                <option value="">Any duration</option>
                {journeyDurations.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
            {filterQuery && (
              <button
                className="min-h-11 text-sm font-semibold text-maroon underline underline-offset-4"
                type="button"
                onClick={() => setFilters(defaultFilters)}
              >
                Clear filters
              </button>
            )}
          </div>
        )}
        {results.length ? (
          <div className={standalone ? "journey-grid" : "journey-list"}>
            {results.map((journey) => (
              <JourneyCard
                key={journey.id}
                journey={journey}
                standalone={standalone}
                filterQuery={filterQuery}
              />
            ))}
          </div>
        ) : (
          <p className="empty-state">
            {unavailable
              ? "Curated tours are temporarily unavailable. Please check back soon."
              : journeys.length
                ? "No tours match these filters. Clear them to see all journeys."
                : "New itineraries are coming soon."}
          </p>
        )}
      </div>
    </section>
  );
}
