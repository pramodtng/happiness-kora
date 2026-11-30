"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { Reveal } from "@/components/ui/ScrollMotion";
import { journeys, journeyStyles } from "@/data/travel";
import { defaultFilters, filterJourneys } from "@/utils/travel.mjs";
import { useTravel } from "./TravelProvider";

const labels = Object.fromEntries(journeyStyles);

function JourneyCard({ journey, onEstimate }) {
  return (
    <article className="panel journey-card">
      <div className="journey-photo">
        <Image src={`/images/${journey.image}.webp`} alt="" fill sizes="(max-width: 600px) 100vw, (max-width: 1050px) 50vw, 33vw" />
        <span className="image-badge">{labels[journey.style]}</span>
        <div className="journey-meta">
          <span>{journey.days} Days / {journey.days - 1} Nights</span>
          <span>{journey.level}</span>
        </div>
      </div>
      <div className="journey-copy">
        <h3>{journey.title}</h3>
        <p className="description">{journey.description}</p>
        <ul className="highlights">
          {journey.highlights.map((highlight) => <li key={highlight}><span aria-hidden="true">✓</span>{highlight}</li>)}
        </ul>
      </div>
      <div className="journey-action">
        <Link className="button button-dark" href="/trip-estimator#estimator" onNavigate={() => onEstimate(journey.days - 1)}>Estimate this trip <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}

export function Journeys({ standalone = false }) {
  const { filters, setFilters, setNights } = useTravel();
  const results = filterJourneys(journeys, filters);
  const hasFinderFilters = Boolean(filters.duration || filters.season);
  const resultKey = results.map(({ id }) => id).join(",");
  const previousResults = useRef(resultKey);
  const resultsGrid = useRef(null);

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
    <section className="section patterned" id="journeys" aria-labelledby="journeys-title" tabIndex={-1}>
      <div className="site-container">
        <Reveal className="section-intro split-intro">
          <div>
            <p className="eyebrow red">Handcrafted Itineraries</p>
            <h2 id="journeys-title">{standalone ? "Find an itinerary" : "Curated Journeys & Sacred Koras"}</h2>
          </div>
          <p>{standalone ? "Filter by journey style, then select a trip to use its duration in the estimator." : "Explore Bhutan with a private guide, from sacred monastery circuits to high Himalayan trails."}</p>
        </Reveal>
        <div className="pills" role="group" aria-label="Filter journeys by style">
          <button className="pill" type="button" aria-pressed={!filters.style && !hasFinderFilters} onClick={() => setFilters(defaultFilters)}>All Journeys ({journeys.length})</button>
          {journeyStyles.map(([style, label]) => (
            <button key={style} className="pill" type="button" aria-pressed={filters.style === style} onClick={() => setFilters({ ...defaultFilters, style })}>{label}</button>
          ))}
        </div>
        <p className={hasFinderFilters ? "filter-summary" : "sr-only"} role="status">{results.length} {results.length === 1 ? "journey" : "journeys"} found{hasFinderFilters ? " for your selected duration or season." : "."}</p>
        {results.length ? (
          <div className="journey-grid" ref={resultsGrid}>
            {results.map((journey) => (
              <JourneyCard key={journey.id} journey={journey} onEstimate={setNights} />
            ))}
          </div>
        ) : (
          <p className="empty-state">Try a different season or duration, or select All Journeys to reset the filters.</p>
        )}
      </div>
    </section>
  );
}
