export type Unit = 'm' | 'yd';

// Scale to thousandths of the entered unit and centavos before conversion.
// One international yard is exactly 9,144 ten-thousandths of a metre.
export function estimateCloth(
  length: string,
  unit: Unit,
  price: string,
  quotedUnit: Unit
) {
  if (
    !/^\d{1,5}(\.\d{1,3})?$/.test(length) ||
    !/^\d{1,8}(\.\d{1,2})?$/.test(price)
  )
    return null;
  const quantity = Math.round(Number(length) * 1000);
  const rate = Math.round(Number(price) * 100);
  if (!quantity || !rate) return null;
  const scale = { m: 10000, yd: 9144 };
  const cents = Math.round(
    (quantity * rate * scale[unit]) / (1000 * scale[quotedUnit])
  );
  return cents / 100;
}
