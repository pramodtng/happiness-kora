import { navigation } from "@/data/travel";
import { getItineraries } from "@/lib/itineraries";
import { getSiteUrl } from "@/lib/site-url";

export default async function sitemap() {
  const siteUrl = getSiteUrl();
  if (!siteUrl) return [];

  const { itineraries } = await getItineraries();
  const paths = [
    "/",
    ...navigation.map(([, href]) => href),
    "/plan-your-kora",
    ...itineraries.map(({ id }) => `/tours/${encodeURIComponent(id)}`),
  ];

  return [...new Set(paths)].map((path) => ({ url: new URL(path, siteUrl).href }));
}
