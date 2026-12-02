import { Suspense } from "react";
import Link from "next/link";
import { getSlides } from "@/lib/slides";
import { HeroCarousel } from "./HeroCarousel";
import { JourneyFinder } from "./JourneyFinder";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Suspense fallback={<HeroBanner slides={[]} />}>
        <PublishedHeroBanner />
      </Suspense>
      <div className="site-container">
        <section className="hero-finder" aria-labelledby="hero-finder-title">
          <h2 id="hero-finder-title">Find your journey</h2>
          <JourneyFinder />
        </section>
      </div>
    </section>
  );
}

async function PublishedHeroBanner() {
  const slides = await getSlides();
  return <HeroBanner slides={slides} />;
}

function HeroBanner({ slides }) {
  return (
    <HeroCarousel slides={slides}>
      <div aria-hidden="true" className="hero-shade absolute inset-0" />
      <div className="site-container relative flex flex-1 flex-col justify-center py-12 lg:py-16">
        <div className="max-w-xl">
          <p className="eyebrow text-amber-light">
            Guided journeys from Thimphu
          </p>
          <h1 id="hero-title">
            Bhutan, at a{" "}
            <em className="block font-semibold text-amber-light">
              walking pace.
            </em>
          </h1>
          <p className="hero-description">
            Walk to cliffside monasteries and through Himalayan villages with
            a Bhutanese guide who can shape the journey around your pace.
          </p>
          <Link className="button button-gold mt-7" href="/plan-your-kora">
            Plan Your Kora <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </HeroCarousel>
  );
}
