import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/ScrollMotion";

export function Spirit({ standalone = false }) {
  return (
      <section className="section spirit" id="spirit" aria-labelledby="spirit-title">
        <div className="site-container spirit-grid">
          <Reveal onScreen={!standalone}>
            <p className="eyebrow">Our Philosophy &amp; Heritage</p>
            {standalone ? (
              <>
                <h2 id="spirit-title">What is a <em>Kora</em>? A Journey Inward &amp; Outward</h2>
                <p>In Himalayan Buddhist tradition, a <strong>kora</strong> is a sacred walk around a stupa, temple, or mountain. Pilgrims walk clockwise, sometimes turning prayer wheels along the way.</p>
                <p>We take that same unhurried approach to travel, making time to listen, walk, and learn from the people who call these valleys home.</p>
              </>
            ) : (
              <>
                <h2 id="spirit-title">The walk that gives us our name</h2>
                <p>A kora is a sacred walk. It inspires how we guide our journeys through Bhutan, with time to stop, listen, and take in the places along the way.</p>
                <Link className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-amber-light underline underline-offset-4" href="/spirit-of-kora">Discover the Spirit of Kora <span aria-hidden="true">→</span></Link>
              </>
            )}
          </Reveal>
          <Reveal onScreen={!standalone} className="spirit-photo">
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
