function imageUrl(path) {
  if (typeof path !== "string" || !path.trim()) return undefined;
  try {
    const url = new URL(path);
    if (["https:", "http:"].includes(url.protocol) && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    return undefined;
  }
}

function getCmsImage(media) {
  const src = imageUrl(media?.url);
  if (!src) return {};

  const candidates = new Map();
  for (const format of Object.values(media.formats ?? {})) {
    const url = imageUrl(format?.url);
    if (url && Number.isInteger(format.width) && format.width > 0) {
      candidates.set(format.width, url);
    }
  }

  if (!candidates.size || !Number.isInteger(media.width) || media.width <= 0) return { src };
  candidates.set(media.width, src);
  const srcSet = [...candidates]
    .sort(([left], [right]) => left - right)
    .map(([width, url]) => `${url.replaceAll(",", "%2C")} ${width}w`)
    .join(", ");

  return { src, srcSet };
}

export function getCmsImages(media) {
  const items = Array.isArray(media) ? media : [media];
  return items.flatMap((item) => {
    const image = getCmsImage(item);
    return image.src ? [{
      ...image,
      alt: item.alternativeText || "",
      caption: item.caption || "",
    }] : [];
  });
}
