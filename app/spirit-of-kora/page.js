import Link from "next/link";
import { Spirit } from "@/components/home/Spirit";
import { PageIntro } from "@/components/layout/PageIntro";

export const metadata = {
  title: "Spirit of Kora",
  description:
    "Discover the meaning of a kora and the approach behind Happiness Kora’s journeys.",
};

export default function SpiritPage() {
  return (
    <div>
      <PageIntro
        title="The Spirit of Kora"
        label="Spirit of Kora"
        description="A look at the sacred practice behind our journeys and what it means to travel with care in Bhutan."
        image="thimphu"
        imageAlt="The white National Memorial Chorten in Thimphu"
      />
      <Spirit standalone />
      <section
        className="section site-container"
        aria-labelledby="travel-with-care"
      >
        <div className="section-intro centered mb-0!">
          <h2 id="travel-with-care">Make time for the places you visit</h2>
          <p>
            Follow your guide’s lead around sacred sites, ask before
            photographing people or rituals, and leave room in the itinerary for
            slower walks and conversations.
          </p>
          <Link className="button mt-6" href="/tours">
            Explore curated tours <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
