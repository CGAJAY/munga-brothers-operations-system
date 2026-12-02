// MVP order-number generator: time-based + random suffix, no DB counter
// needed. Collision risk is negligible at this scale. If the business later
// wants strictly sequential human-friendly numbers (ORD-0001, ORD-0002...),
// that requires a dedicated atomic counter document — a deliberate later
// upgrade, not done here.
export const generateOrderNumber = (): string => {
  const timePart = Date.now().toString(36).toUpperCase();
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ORD-${timePart}-${randomPart}`;
};
