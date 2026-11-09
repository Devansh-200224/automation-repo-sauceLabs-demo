/**
 * The one place presentation noise is removed before a value is compared.
 * Use it on every string read off the page; never trim ad hoc in a test.
 */
export function normalizeText(value: string | null | undefined): string {
  return (value ?? '').replace(/\s+/g, ' ').trim();
}

/** "$29.99" -> 29.99. Throws on anything that is not a price. */
export function priceToNumber(value: string): number {
  const amount = Number(normalizeText(value).replace(/[^0-9.]/g, ''));
  if (Number.isNaN(amount)) throw new Error(`Not a price: "${value}"`);
  return amount;
}
