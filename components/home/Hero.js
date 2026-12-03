import { Suspense } from "react";
import Link from "next/link";
import { getSlides } from "@/lib/slides";
import { HeroCarousel } from "./HeroCarousel";

export function Hero() {
  const copy = (
    <div className="site-container hero-copy">
      <div className="max-w-xl">
        <p className="eyebrow">Guided journeys from Thimphu</p>
        <h1 id="hero-title">Bhutan, at a <em>walking pace.</em></h1>
        <p className="hero-description">Explore cliffside monasteries and Himalayan villages with a Bhutanese guide, at a pace that suits you.</p>
        <Link className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-white underline decoration-white/45 underline-offset-4 hover:decoration-white" href="/tours">Browse tours <span className="ml-2" aria-hidden="true">→</span></Link>
      </div>
    </div>
  );
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Suspense fallback={<HeroCarousel slides={[]}>{copy}</HeroCarousel>}>
        <PublishedHeroCarousel>{copy}</PublishedHeroCarousel>
      </Suspense>
    </section>
  );
}

async function PublishedHeroCarousel({ children }) {
  const slides = await getSlides();
  return <HeroCarousel slides={slides}>{children}</HeroCarousel>;
}
