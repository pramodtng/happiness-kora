"use client";

import { CmsImage } from "@/components/ui/CmsImage";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { Reveal } from "@/components/ui/ScrollMotion";
import { journeyDurations, journeyStyles } from "@/data/travel";
import { defaultFilters, filterJourneys } from "@/utils/travel.mjs";

const labels = Object.fromEntries(journeyStyles);

function JourneyCard({ journey, standalone }) {
  const category = journey.category || labels[journey.style];
  const facts = (
    <div className="mt-2 flex flex-wrap items-baseline gap-y-1 text-xs font-semibold text-muted">
      <span>{journey.duration || "Ask about duration"}</span>
    </div>
  );

  return (
    <article className={standalone ? "panel flex flex-col" : "grid gap-3 py-5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-x-6 sm:gap-y-1 lg:grid-cols-[16rem_minmax(0,1fr)_auto] lg:items-start lg:gap-x-8"}>
      <div className={`relative overflow-hidden ${standalone ? "aspect-[1.7]" : "aspect-[1.7] rounded-lg sm:row-span-2 lg:row-span-1"}`}>
        <CmsImage
          className="object-cover"
          src={journey.imageUrl ?? `/images/${journey.image}.webp`}
          srcSet={journey.imageSrcSet}
          alt={journey.imageAlt}
          fill
          sizes={standalone ? "(max-width: 600px) 100vw, (max-width: 1050px) 50vw, 33vw" : "(max-width: 639px) 100vw, (max-width: 1023px) 224px, 256px"}
          unoptimized={Boolean(journey.imageUrl)}
        />
      </div>
      <div className={standalone ? "grow p-6" : "min-w-0"}>
        {category && <span className="mb-1 inline-block text-xs font-semibold text-teal">{category}</span>}
        <h3 className={`leading-tight ${standalone ? "text-[1.7rem]" : "text-[1.85rem]"}`}>{journey.title}</h3>
        {facts}
        <p className={`description text-sm lg:text-[.95rem] ${standalone ? "mt-3 line-clamp-3" : "mt-2 line-clamp-2"}`}>{journey.description}</p>
      </div>
      <div className={standalone ? "px-6 pb-5" : "sm:col-start-2 lg:col-start-3 lg:row-start-1 lg:self-center"}>
        <Link className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-sm font-semibold text-maroon underline decoration-line underline-offset-4 hover:decoration-maroon" href={`/tours/${journey.id}`} aria-label={`View itinerary for ${journey.title}`}>View itinerary <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}

export function Journeys({ journeys, standalone = false, unavailable = false }) {
  const searchParams = useSearchParams();
  const filters = {
    style: journeyStyles.find(([value]) => value === searchParams.get("style"))?.[0] ?? "",
    duration: journeyDurations.find(([value]) => value === searchParams.get("duration"))?.[0] ?? "",
  };
  const results = standalone ? filterJourneys(journeys, filters) : journeys.slice(0, 3);
  const selectedLabels = [
    labels[filters.style],
    journeyDurations.find(([value]) => value === filters.duration)?.[1],
  ].filter(Boolean);
  const resultKey = results.map(({ id }) => id).join(",");
  const previousResults = useRef(resultKey);
  const resultsGrid = useRef(null);

  function setFilters(nextFilters) {
    const url = new URL(window.location.href);
    for (const [name, value] of Object.entries(nextFilters)) {
      if (value) url.searchParams.set(name, value);
      else url.searchParams.delete(name);
    }
    window.history.replaceState(null, "", url);
  }

  useLayoutEffect(() => {
    if (previousResults.current === resultKey) return;
    previousResults.current = resultKey;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fade = resultsGrid.current?.animate?.([{ opacity: 0.9 }, { opacity: 1 }], {
      duration: 160,
      easing: "ease-out",
    });
    return () => fade?.cancel();
  }, [resultKey]);

  return (
    <section className={standalone ? "section patterned" : "section home-journeys"} id="journeys" aria-labelledby="journeys-title" tabIndex={-1}>
      <div className="site-container">
        <Reveal onScreen={!standalone} className="section-intro split-intro">
          <div>
            <p className="eyebrow red">{standalone ? "Handcrafted Itineraries" : "Curated tours"}</p>
            <h2 id="journeys-title">{standalone ? "Find an itinerary" : "Journeys through Bhutan"}</h2>
          </div>
          <p>{standalone ? "Filter by journey style, then open an itinerary to see the trip details." : "Compare monastery walks, valley stays, and high-altitude treks at a glance."}</p>
        </Reveal>
        {standalone && <div className="pills" role="group" aria-label="Filter journeys by style">
          <button className="pill" type="button" aria-pressed={selectedLabels.length === 0} onClick={() => setFilters(defaultFilters)}>All Journeys ({journeys.length})</button>
          {journeyStyles.map(([style, label]) => (
            <button key={style} className="pill" type="button" aria-pressed={filters.style === style} onClick={() => setFilters({ style })}>{label}</button>
          ))}
        </div>}
        {standalone && selectedLabels.length > 0 && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-muted">
            <p role="status">{selectedLabels.join(" · ")}</p>
            <button className="min-h-11 font-semibold text-maroon underline underline-offset-4" type="button" onClick={() => setFilters(defaultFilters)}>
              Clear filters
            </button>
          </div>
        )}
        {results.length ? (
          <div className={standalone ? "journey-grid" : "journey-list"} ref={resultsGrid}>
            {results.map((journey) => (
              <JourneyCard key={journey.id} journey={journey} standalone={standalone} />
            ))}
          </div>
        ) : (
          <p className="empty-state">{unavailable ? "Curated tours are temporarily unavailable. Please check back soon." : journeys.length ? "No tours match these filters. Clear them to see all journeys." : "New itineraries are coming soon."}</p>
        )}
        {!standalone && results.length > 0 && <Link className="button mt-6" href="/tours">Browse all tours <span aria-hidden="true">→</span></Link>}
      </div>
    </section>
  );
}
