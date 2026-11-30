export const defaultFilters = { style: "", duration: "", season: "" };

// shortcut: sample land costs and exchange rates until live pricing is available.
export const currencyRates = { USD: 1, BTN: 85, EUR: 0.92 };

export function formatMoney(amount, currency) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount * currencyRates[currency]);
}

export function filterJourneys(journeys, { style, duration, season }) {
  return journeys.filter((journey) => {
    const length = journey.days <= 7 ? "short" : journey.days <= 10 ? "medium" : "long";
    return (
      (!style || journey.style === style) &&
      (!duration || length === duration) &&
      (!season || journey.seasons.includes(season))
    );
  });
}

export function estimateTrip(nights, adults, children) {
  const travelers = adults + children;
  const land = nights * (adults * 210 + children * 150);
  const sdf = nights * (adults * 100 + children * 50);
  const visa = travelers * 40;
  const total = land + sdf + visa;

  return { land, sdf, visa, total, perTraveler: total / travelers };
}
