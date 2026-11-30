import Image from "next/image";
import Link from "next/link";

export function PageIntro({ title, label, description, image, imageAlt }) {
  return (
    <section className="page-intro" aria-labelledby="page-title">
      <div className="site-container page-intro-grid">
        <div className="page-intro-copy">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{label}</span>
          </nav>
          <h1 id="page-title">{title}</h1>
          <p>{description}</p>
        </div>
        <div className="page-intro-photo">
          <Image src={`/images/${image}.webp`} alt={imageAlt} fill sizes="(max-width: 767px) 100vw, 50vw" preload />
        </div>
      </div>
    </section>
  );
}
