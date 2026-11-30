import Image from "next/image";
import { HeroBackdrop } from "@/components/ui/ScrollMotion";
import { JourneyFinder } from "./JourneyFinder";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <HeroBackdrop>
        <Image className="object-cover object-center" src="/images/mountain.webp" alt="" fill sizes="100vw" preload />
      </HeroBackdrop>
      <div className="site-container hero-content">
        <p className="image-badge hero-badge">Bhutanese Tour Specialists · Thimphu, Bhutan</p>
        <h1 id="hero-title">Walk the Sacred Path of <em>Gross National Happiness</em></h1>
        <p className="hero-description">
          Mindful cultural immersions, ancient monastery <em>koras</em>, and high-altitude
          Himalayan expeditions crafted with warmth in the Land of the Thunder Dragon.
        </p>
        <JourneyFinder />
        <ul className="hero-details">
          <li><span aria-hidden="true">◇</span> Sacred Monastery Koras</li>
          <li><span aria-hidden="true">♧</span> Himalayan Treks</li>
          <li><span aria-hidden="true">✧</span> Private Bhutanese Guides</li>
        </ul>
      </div>
    </section>
  );
}
