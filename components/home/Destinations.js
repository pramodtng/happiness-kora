"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal } from "@/components/ui/ScrollMotion";
import { destinations } from "@/data/travel";

export function Destinations({ standalone = false }) {
  const [selection, setSelection] = useState(null);
  const active = selection ?? "phobjikha";
  const destination = destinations.find(({ id }) => id === active);

  return (
    <section className="section site-container" id="destinations" aria-labelledby="destinations-title">
      <Reveal className="section-intro centered">
        <p className="eyebrow">Sacred Valleys &amp; Dzongs</p>
        <h2 id="destinations-title">{standalone ? "Choose a valley to explore" : "Explore Bhutan’s Living Sanctuaries"}</h2>
        <p>{standalone ? "Compare places to visit, things to do, and the best time to go." : "From the cliffside sanctuary of Paro Taktsang to the spiritual heartland of Bumthang, discover the valleys that shape our curated pilgrimages."}</p>
      </Reveal>
      <div className="pills centered-pills" role="group" aria-label="Choose a destination">
        {destinations.map(({ id, name }) => (
          <button
            key={id}
            type="button"
            className="pill"
            aria-pressed={active === id}
            onClick={() => id !== active && setSelection(id)}
          >
            {name}
          </button>
        ))}
      </div>
      <Reveal as="article" className="panel destination-card" aria-live="polite">
        <div className="destination-photo">
          <Image src={`/images/${destination.image}.webp`} alt={destination.alt} fill sizes="(max-width: 800px) 100vw, 50vw" />
          {destination.elevation && <span className="image-badge">Elevation: {destination.elevation}</span>}
        </div>
        <div className="destination-details">
          <div key={destination.id} className={selection ? "destination-enter" : undefined}>
            <p className="eyebrow">{destination.label}</p>
            <h3>{destination.name}</h3>
            <p className="description">{destination.description}</p>
            <h4>Sacred Highlights</h4>
            <ul className="highlights destination-highlights">
              {destination.highlights.map((highlight) => <li key={highlight}><span aria-hidden="true">✧</span>{highlight}</li>)}
            </ul>
            <div className="best-time"><span>Best time to visit</span><strong>{destination.bestTime}</strong></div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
