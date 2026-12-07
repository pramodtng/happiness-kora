"use client";

import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { CmsImage } from "@/components/ui/CmsImage";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/ui/ScrollMotion";

export function Destinations({
  destinations,
  standalone = false,
  unavailable = false,
  initialValley,
}) {
  const [selection, setSelection] = useState(null);
  const destination =
    destinations.find(({ id }) => id === (selection ?? initialValley ?? "phobjikha")) ??
    destinations[0];

  return (
    <section
      className={
        standalone
          ? "section site-container"
          : "section site-container home-destinations"
      }
      id="destinations"
      aria-labelledby="destinations-title"
    >
      <Reveal
        className={standalone ? "section-intro centered" : "section-intro split-intro"}
      >
        <div>
          <p className="eyebrow">Sacred Valleys &amp; Dzongs</p>
          <h2 id="destinations-title">
            {standalone ? "Choose a valley to explore" : "Start with a valley"}
          </h2>
        </div>
        <p>
          {standalone
            ? "Compare places to visit, things to do, and the best time to go."
            : "Choose a valley to see what to visit and when to go."}
        </p>
      </Reveal>
      {destination ? (
        <>
          <div
            className={standalone ? "pills centered-pills" : "destination-tabs"}
            role="group"
            aria-label="Choose a destination"
          >
            {destinations.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                className={standalone ? "pill" : "destination-tab"}
                aria-pressed={destination.id === id}
                onClick={() => id !== destination.id && setSelection(id)}
              >
                {name}
              </button>
            ))}
          </div>
          <Reveal
            as="article"
            className={
              standalone ? "panel destination-card" : "destination-card"
            }
            aria-live="polite"
          >
            <div className="destination-photo">
              <CmsImage
                src={
                  destination.coverUrl ??
                  `/images/${destination.image ?? "mountain"}.webp`
                }
                srcSet={destination.coverSrcSet}
                alt={
                  destination.coverUrl || destination.image
                    ? destination.alt
                    : ""
                }
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
                unoptimized={Boolean(destination.coverUrl)}
              />
              {standalone && destination.elevation && (
                <span className="image-badge">
                  Elevation: {destination.elevation}
                </span>
              )}
            </div>
            {/* Stack the details so the longest valley sets the height at each width. */}
            <div className="grid min-w-0">
              {(standalone ? destinations : [destination]).map((valley) => (
                <div
                  key={valley.id}
                  className={`destination-details col-start-1 row-start-1 ${valley.id === destination.id ? "" : "invisible"}`}
                  aria-hidden={valley.id !== destination.id || undefined}
                >
                  <p className="eyebrow">{valley.label}</p>
                  <h3>{valley.name}</h3>
                  <p
                    className={
                      standalone ? "description" : "description line-clamp-3"
                    }
                  >
                    {valley.description}
                  </p>
                  {standalone && (
                    <>
                      <h4>Sacred Highlights</h4>
                      <ul className="highlights destination-highlights">
                        {valley.highlights.map((highlight) => (
                          <li key={highlight}>
                            <span aria-hidden="true">✧</span>
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                  <dl className="destination-facts">
                    <div>
                      <dt>Best time to visit</dt>
                      <dd>{valley.bestTime}</dd>
                    </div>
                    {!standalone && valley.elevation && <div><dt>Elevation</dt><dd>{valley.elevation}</dd></div>}
                  </dl>
                  {!standalone && (
                    <Link
                      className="editorial-link mt-3"
                      href={`/destinations?valley=${encodeURIComponent(valley.id)}#destinations`}
                    >
                      <span>Explore {valley.name}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
          {standalone && <PhotoGallery photos={destination.gallery} />}
        </>
      ) : (
        <p className="empty-state text-center">
          {unavailable
            ? "Destinations are temporarily unavailable. Please check back soon."
            : "Destination guides are coming soon."}
        </p>
      )}
    </section>
  );
}
