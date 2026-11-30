import Link from "next/link";

export function Brand({ footer = false }) {
  return (
    <Link className="brand" href="/">
      <span className="brand-mark" aria-hidden="true"><span>◇</span></span>
      <span>
        <strong>Happiness Kora</strong>
        <small>Tours • {footer ? "Kingdom of Bhutan" : "Bhutan"}</small>
      </span>
    </Link>
  );
}

