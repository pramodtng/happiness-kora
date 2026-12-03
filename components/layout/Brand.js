import Link from "next/link";

export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span>◇</span>
    </span>
  );
}

export function Brand({ footer = false, onNavigate }) {
  return (
    <Link className="brand" href="/" onNavigate={onNavigate}>
      <BrandMark />
      <span>
        <strong>Happiness Kora</strong>
        <small>Tours • {footer ? "Kingdom of Bhutan" : "Bhutan"}</small>
      </span>
    </Link>
  );
}
