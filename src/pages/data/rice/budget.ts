/** Household purchases, in kilograms to the nearest gram. */
export const validQuantity = (kg: string) =>
  /^(?:\d+(?:\.\d{0,3})?|\.\d{1,3})$/.test(kg) &&
  Number(kg) > 0 &&
  Number(kg) < 1000;

/** A peso price to the nearest centavo. */
export const validPrice = (price: string) =>
  /^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(price) &&
  Number(price) > 0 &&
  Number(price) < 10000;

/** Calculate in grams and centavos so fractional kilos round only at the end. */
export function budget(weeklyKg: string, pricePerKg: string) {
  if (!validQuantity(weeklyKg) || !validPrice(pricePerKg)) return null;
  const grams = Math.round(Number(weeklyKg) * 1000);
  const centavos = Math.round(Number(pricePerKg) * 100);
  return {
    weekly: Math.round((grams * centavos) / 1000) / 100,
    monthly: Math.round((grams * centavos * 52) / 12000) / 100,
  };
}
