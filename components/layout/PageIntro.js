import { CmsImage } from "@/components/ui/CmsImage";
import Link from "next/link";

export function PageIntro({ title, label, parent, description, image, imageUrl, imageSrcSet, imageAlt, children }) {
  return (
    <section className="page-intro" aria-labelledby="page-title">
      <div className="site-container page-intro-grid">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          {parent && <><Link href={parent.href}>{parent.label}</Link><span aria-hidden="true">/</span></>}
          <span aria-current="page">{label}</span>
        </nav>
        <div className="page-intro-copy">
          <h1 id="page-title">{title}</h1>
          <p>{description}</p>
          {children}
        </div>
        <div className="page-intro-photo">
          <CmsImage src={imageUrl ?? `/images/${image}.webp`} srcSet={imageSrcSet} alt={imageAlt} fill sizes="(max-width: 767px) 100vw, 50vw" preload unoptimized={Boolean(imageUrl)} />
        </div>
      </div>
    </section>
  );
}
