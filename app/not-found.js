import Link from "next/link";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="section border-b border-line/80"
    >
      <div className="site-container text-center">
        <p className="eyebrow red">Error 404</p>
        <h1 id="not-found-title" className="section-heading mt-3">
          Page not found
        </h1>
        <p className="description mx-auto mt-4 max-w-md text-pretty">
          This page may have moved or the link may be out of date.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <Link href="/" className="button">
            Back to home
          </Link>
          <Link href="/tours" className="editorial-link">
            Browse tours <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
