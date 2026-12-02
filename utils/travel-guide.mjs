export function guideHref(value) {
  if (typeof value !== "string" || !value) return undefined;
  if (/[\s\\]/.test(value)) return undefined;
  if (value.startsWith("/") && !value.startsWith("//")) return value;

  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch {
    return undefined;
  }
}
