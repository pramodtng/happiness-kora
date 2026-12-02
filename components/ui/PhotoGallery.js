import { CmsImage } from "./CmsImage";

export function PhotoGallery({ photos }) {
  if (!photos.length) return null;

  return (
    <div className="mt-8">
      <h3 className="mb-4 text-2xl">Photo gallery</h3>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {photos.map(({ src, srcSet, alt, caption }, index) => (
          <li key={src}>
            <a
              className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-paper"
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${alt || caption || `photo ${index + 1}`} in a new tab`}
            >
              <CmsImage src={src} srcSet={srcSet} alt={alt} fill sizes="(max-width: 639px) 50vw, 33vw" className="object-cover" unoptimized />
            </a>
            {caption && <p className="mt-2 text-xs text-muted">{caption}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
