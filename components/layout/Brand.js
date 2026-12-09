import Image from "next/image";
import Link from "next/link";

export function BrandMark() {
  return (
    <Image
      src="/logo.jpg"
      alt=""
      width={1080}
      height={1061}
      sizes="(min-width: 640px) 48px, 44px"
      className="brand-mark"
    />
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
