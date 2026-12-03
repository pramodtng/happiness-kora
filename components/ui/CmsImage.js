import Image from "next/image";

export function CmsImage({ srcSet, sizes, preload, alt, ...props }) {
  if (!srcSet) return <Image {...props} alt={alt} sizes={sizes} preload={preload} />;

  return (
    <picture className={props.fill ? "absolute inset-0 block" : undefined}>
      <source srcSet={srcSet} sizes={sizes} />
      <Image {...props} alt={alt} sizes={sizes} loading={preload ? "eager" : undefined} fetchPriority={preload ? "high" : undefined} />
    </picture>
  );
}
