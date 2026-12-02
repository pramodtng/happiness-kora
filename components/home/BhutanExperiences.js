import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/ScrollMotion";

const experiences = [
  {
    title: "Make time for a tshechu",
    description: "At these Buddhist festivals, communities gather for masked dances and religious ceremonies. Ask your guide which celebrations fall during your visit.",
  },
  {
    title: "Spend a night in a village homestay",
    description: "Share a home-cooked meal and get to know your hosts. Depending on the season and the household, you might help pick vegetables or prepare dinner.",
  },
  {
    title: "Try Bhutanese cooking",
    description: "Try ema datshi, a dish of chillies and cheese, then ask your guide which local dishes are in season.",
  },
];

export function BhutanExperiences() {
  return (
    <section className="section site-container" id="bhutan-experiences" aria-labelledby="bhutan-experiences-title">
      <div className="grid gap-5 lg:grid-cols-2 lg:gap-x-14">
        <Reveal as="h2" onScreen id="bhutan-experiences-title" className="text-[clamp(2.4rem,4.3vw,3.5rem)] leading-[1.02] lg:col-start-2">How to spend your time in Bhutan</Reveal>
        <Reveal as="figure" onScreen className="lg:col-start-1 lg:row-start-1 lg:row-span-2 lg:self-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface">
            <Image src="/images/punakha.webp" alt="Punakha Dzong beside the river" fill sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-xs text-muted">Punakha Dzong, Punakha Valley</figcaption>
        </Reveal>
        <Reveal onScreen className="lg:col-start-2">
          <ul className="divide-y divide-line border-y border-line">
            {experiences.map(({ title, description }) => (
              <li key={title} className="py-4">
                <h3 className="text-2xl leading-tight">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted sm:text-base">{description}</p>
              </li>
            ))}
          </ul>
          <Link className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-maroon underline decoration-line underline-offset-4 hover:decoration-maroon" href="/plan-your-kora">
            Plan your Bhutan trip <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
