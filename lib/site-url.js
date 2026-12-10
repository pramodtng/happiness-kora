export function getSiteUrl() {
  const value = process.env.SITE_URL || (process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://happinesskora.bt");

  const url = new URL(value);
  if (!["https:", "http:"].includes(url.protocol) || url.username || url.password ||
      url.pathname !== "/" || url.search || url.hash) {
    throw new Error("SITE_URL must be a public site origin, such as https://example.com");
  }
  return url;
}
