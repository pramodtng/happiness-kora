import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/ScrollMotion";

const planningTips = [
  ["Before you book", "Check the official entry guidance for your passport and use the estimator to build a starting budget. Review what your itinerary includes and budget separately for international flights."],
  ["What to pack", "Bring layers for cooler mornings, sturdy shoes for uneven paths, and clothing that covers your shoulders and knees for sacred sites."],
  ["Visiting temples and monasteries", "Check photography rules before entering. Follow posted signs and your guide’s advice about shoes, dress, and how to move around the site."],
  ["Planning high-altitude walks", "Allow time to acclimatize. Tell your guide early if you feel unwell and ask about a lower-altitude option if you are unsure about a route."],
];

export function Spirit({ standalone = false }) {
  return (
      <section className="section spirit" id="spirit" aria-labelledby="spirit-title">
        <div className="site-container spirit-grid">
          <Reveal>
            <p className="eyebrow">Our Philosophy &amp; Heritage</p>
            <h2 id="spirit-title">What is a <em>Kora</em>? A Journey Inward &amp; Outward</h2>
            <p>In Himalayan Buddhist tradition, a <strong>kora</strong> is a sacred walk around a stupa, temple, or mountain. Pilgrims walk clockwise, sometimes turning prayer wheels along the way.</p>
            <p>We take that same unhurried approach to travel, making time to listen, walk, and learn from the people who call these valleys home.</p>
          </Reveal>
          <Reveal className="spirit-photo">
            <Image
              src={standalone ? "/images/druk.webp" : "/images/thimphu.webp"}
              alt={standalone ? "A chorten and prayer flags on the Druk Path" : "National Memorial Chorten in Thimphu"}
              fill sizes="(max-width: 800px) 100vw, 50vw"
            />
          </Reveal>
        </div>
      </section>
  );
}

export function TravelGuide({ standalone = false }) {
  return (
      <section className="section patterned" id="guide" aria-labelledby="guide-title">
        <div className="site-container">
          <Reveal className="section-intro centered">
            <p className="eyebrow">Traveler Resources</p>
            <h2 id="guide-title">{standalone ? "Plan the essentials" : "Bhutan Travel Guide"}</h2>
          </Reveal>
          <Reveal className="guide-grid">
            <article className="panel"><h3>Visas &amp; Entry</h3><p>Check requirements for your passport before arranging travel.</p><a href="https://bhutan.travel/visa">Official visa guidance →</a></article>
            <article className="panel"><h3>Trip Costs</h3><p>Budget for accommodation, local transport, and the Sustainable Development Fee.</p><Link href="/trip-estimator">Calculate your estimate →</Link></article>
            <article className="panel"><h3>When to Visit</h3><p>Choose a valley to see when to visit for walks, cultural sites, or crane watching.</p><Link href="/destinations">Explore destinations →</Link></article>
          </Reveal>
          {standalone && (
            <div className="guide-tips" aria-labelledby="planning-tips">
              <h2 id="planning-tips">Before you travel</h2>
              {planningTips.map(([question, answer]) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          )}
        </div>
      </section>
  );
}
