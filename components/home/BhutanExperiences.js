import Image from "next/image";
import { Reveal } from "@/components/ui/ScrollMotion";

const experiences = [
  {
    title: "Watch the masked dances at a tshechu",
    description: "Communities gather for masked dances and Buddhist ceremonies. Your guide can help you find a celebration during your visit.",
  },
  {
    title: "Spend a night in a village homestay",
    description: "Share a home-cooked meal and get to know your hosts. Depending on the season and the household, you might help pick vegetables or prepare dinner.",
  },
  {
    title: "Taste ema datshi",
    description: "Chillies and cheese are the heart of this Bhutanese dish. Ask your guide what else is in season.",
  },
];

export function BhutanExperiences() {
  return (
    <section className="section site-container" id="bhutan-experiences" aria-labelledby="bhutan-experiences-title">
      <div className="grid gap-5 lg:grid-cols-2 lg:gap-x-14">
        <Reveal as="h2" id="bhutan-experiences-title" className="section-heading lg:col-start-2">Spend time with the people who call Bhutan home</Reveal>
        <Reveal as="figure" className="lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:self-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface">
            <Image src="/images/thimphu.webp" alt="National Memorial Chorten in Thimphu" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-xs text-muted">National Memorial Chorten, Thimphu</figcaption>
        </Reveal>
        <Reveal className="lg:col-start-2">
          <ul className="divide-y divide-line border-y border-line">
            {experiences.map(({ title, description }) => (
              <li key={title} className="py-4">
                <h3 className="text-2xl leading-tight">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted sm:text-base">{description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
