"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/ScrollMotion";
import { estimateTrip, formatMoney } from "@/utils/travel.mjs";
import { useTravel } from "./TravelProvider";

function TravelerCounter({ label, value, onChange, min }) {
  return (
    <div className="traveler-counter" role="group" aria-label={label}>
      <strong>{label}</strong>
      <div>
        <button type="button" aria-label={`Remove one: ${label}`} disabled={value === min} onClick={() => onChange(value - 1)}>−</button>
        <span>{value}</span>
        <button type="button" aria-label={`Add one: ${label}`} disabled={value === 20} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </div>
  );
}

export function TripEstimator() {
  const { currency, nights, setNights } = useTravel();
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const { land, sdf, visa, total, perTraveler } = estimateTrip(nights, adults, children);
  const money = (amount) => formatMoney(amount, currency);

  return (
    <section className="section site-container" id="estimator" aria-labelledby="estimator-title">
      <Reveal className="panel estimator">
        <div className="estimator-inputs">
          <p className="eyebrow red">Transparent Bhutan Travel Planning</p>
          <h2 id="estimator-title">Bhutan Trip Cost &amp; SDF Estimator</h2>
          <p className="description">Estimate your private land package, visa fees, and Bhutan’s Sustainable Development Fee (SDF). This estimate uses the standard USD visitor rates.</p>
          <div className="range-heading">
            <label htmlFor="nights">Duration of Stay (Nights in Bhutan)</label>
            <span>{nights} Nights / {nights + 1} Days</span>
          </div>
          <input id="nights" type="range" min={3} max={16} value={nights} onChange={(event) => setNights(event.target.valueAsNumber)} />
          <div className="range-labels" aria-hidden="true"><span>3 Nights</span><span>7 Nights</span><span>12 Nights</span><span>16 Nights</span></div>
          <div className="traveler-grid">
            <TravelerCounter label="Adults (12+ yrs)" min={1} value={adults} onChange={setAdults} />
            <TravelerCounter label="Children (6–11 yrs)" min={0} value={children} onChange={setChildren} />
          </div>
          <p className="estimate-note">Sample package prices and exchange rates. For other age groups or nationality-based rates, check <a href="https://bhutan.travel/faqs">Bhutan Travel’s official guidance</a>.</p>
        </div>
        <div className="estimate-result patterned">
          <div className="estimate-heading"><p className="eyebrow">Estimated Breakdown</p><span>{currency}</span></div>
          <dl>
            <div><dt>Private Land Package</dt><dd>{money(land)}</dd></div>
            <div><dt>Bhutan Government SDF Contribution</dt><dd>{money(sdf)}</dd></div>
            <div><dt>Bhutan Visa Processing Fee</dt><dd>{money(visa)}</dd></div>
            <div className="estimate-total"><dt>Total Estimated Trip</dt><dd><output aria-live="polite">{money(total)}</output></dd></div>
          </dl>
          <p>Approx. {money(perTraveler)} per traveler • Excludes international flights</p>
        </div>
      </Reveal>
    </section>
  );
}
