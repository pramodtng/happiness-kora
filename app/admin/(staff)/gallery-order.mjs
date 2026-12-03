export function orderSavedPhotos(photos, value) {
  if (typeof value !== "string") return null;
  let order;
  try {
    order = JSON.parse(value);
  } catch {
    return null;
  }
  if (!Array.isArray(order) || new Set(order).size !== order.length ||
    order.some((index) => !Number.isInteger(index) || index < 0 || index >= photos.length)) return null;
  return order.map((index) => photos[index]);
}
