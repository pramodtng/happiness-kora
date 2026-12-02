export const defaultFilters = { style: "", duration: "" };

export function filterJourneys(journeys, { style, duration }) {
  return journeys.filter((journey) => {
    const length = journey.days == null ? null : journey.days <= 7 ? "short" : journey.days <= 10 ? "medium" : "long";
    return (
      (!style || journey.style === style) &&
      (!duration || length === duration)
    );
  });
}
