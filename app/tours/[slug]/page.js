import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoadingIndicator } from "@/components/ui/LoadingIndicator";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { PageIntro } from "@/components/layout/PageIntro";
import { TourEnquiryLink } from "@/components/travel/TourEnquiryLink";
import { journeyDurations, journeyStyles } from "@/data/travel";
import { getItineraries } from "@/lib/itineraries";
import { getSiteUrl } from "@/lib/site-url";

async function findTour(slug) {
  const { itineraries, unavailable } = await getItineraries(slug);
  return {
    tour: itineraries.find(
      (item) => item.id === slug || item.documentId === slug,
    ),
    unavailable,
  };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { tour } = await findTour(slug);
  if (!tour) return { title: "Curated Tours" };

  const siteUrl = getSiteUrl();
  const canonical =
    siteUrl && new URL(`/tours/${encodeURIComponent(tour.id)}`, siteUrl).href;
  const image =
    tour.imageUrl ??
    (siteUrl && new URL(`/images/${tour.image}.webp`, siteUrl).href);

  return {
    title: tour.title,
    description: tour.description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      type: "website",
      siteName: "Happiness Kora",
      title: tour.title,
      description: tour.description,
      url: canonical,
      images: image
        ? [{ url: image, alt: tour.imageAlt || tour.title }]
        : undefined,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: tour.title,
      description: tour.description,
      images: image ? [image] : undefined,
    },
  };
}

async function ItineraryDetails({ params, searchParams }) {
  const { slug } = await params;
  const { tour, unavailable } = await findTour(slug);
  if (unavailable) {
    return (
      <p className="section site-container" role="status">
        This itinerary is temporarily unavailable. Please check back soon.
      </p>
    );
  }
  if (!tour) notFound();
  const { style, duration } = await searchParams;
  const filters = new URLSearchParams();
  if (journeyStyles.some(([value]) => value === style))
    filters.set("style", style);
  if (journeyDurations.some(([value]) => value === duration))
    filters.set("duration", duration);
  const toursHref = filters.size ? `/tours?${filters}#journeys` : "/tours";

  return (
    <>
      <PageIntro
        title={tour.title}
        label="Itinerary"
        parent={{ href: toursHref, label: "Curated Tours" }}
        description={tour.description}
        image={tour.image}
        imageUrl={tour.imageUrl}
        imageSrcSet={tour.imageSrcSet}
        imageAlt={tour.imageAlt}
      />
      <section
        className="section site-container"
        aria-labelledby="itinerary-title"
      >
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
          <aside
            className="panel p-6 sm:p-8 lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1"
            aria-labelledby="trip-details"
          >
            {tour.category && <p className="eyebrow">{tour.category}</p>}
            <h2 id="trip-details" className="mt-2 text-4xl">
              At a glance
            </h2>
            <dl className="mt-5 grid gap-4 border-y border-line py-5 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Duration</dt>
                <dd className="text-right font-semibold">
                  {tour.duration || "Ask about duration"}
                </dd>
              </div>
            </dl>
            <TourEnquiryLink tourId={tour.id} />
            <p className="description mt-4 text-sm">
              Ask about accommodation, meals, guide service, local transport,
              visa fees, and SDF.
            </p>
          </aside>
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <Link
              className="text-sm font-semibold text-teal underline underline-offset-4"
              href={toursHref}
            >
              ← {filters.size ? "Back to filtered tours" : "All curated tours"}
            </Link>
            <h2 id="itinerary-title" className="mt-4 text-4xl sm:text-5xl">
              Journey highlights
            </h2>
            <ul className="highlights mt-5">
              {tour.highlights.map((highlight) => (
                <li key={highlight}>
                  <span aria-hidden="true">✓</span>
                  {highlight}
                </li>
              ))}
            </ul>
            <PhotoGallery photos={tour.gallery} />
          </div>
        </div>
      </section>
    </>
  );
}

export default function ItineraryPage({ params, searchParams }) {
  return (
    <Suspense
      fallback={
        <div className="section site-container">
          <LoadingIndicator label="Loading itinerary…" />
        </div>
      }
    >
      <ItineraryDetails params={params} searchParams={searchParams} />
    </Suspense>
  );
}
