const CURRENCIES = new Set(['SAR', 'USD', 'EUR']);
const MAX_MINOR_UNITS = 10_000_000; // 100,000.00 in major units

/** Amounts are integer minor units (e.g. halalas). Floats are rejected, never rounded. */
export function validatePayment(input) {
  const errors = [];
  if (!input || typeof input !== 'object') return { ok: false, errors: ['body must be an object'] };
  if (!Number.isInteger(input.amountMinor)) errors.push('amountMinor must be an integer');
  else if (input.amountMinor <= 0) errors.push('amountMinor must be positive');
  else if (input.amountMinor > MAX_MINOR_UNITS) errors.push('amountMinor exceeds limit');
  if (!CURRENCIES.has(input.currency)) errors.push('unsupported currency');
  if (typeof input.reference !== 'string' || !/^[A-Za-z0-9-]{6,36}$/.test(input.reference)) errors.push('invalid reference');
  return errors.length ? { ok: false, errors } : { ok: true };
}
