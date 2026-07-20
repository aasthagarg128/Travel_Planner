// Mirrors the backend's mocked rate table in exchange-rate.service.ts.
export const MOCK_RATES: Record<string, number> = { USD: 1, EUR: 0.92, GBP: 0.79, INR: 83.4, JPY: 149.8 };

export const SUPPORTED_CURRENCIES = Object.keys(MOCK_RATES);

export function convertFromUsd(amountUsd: number, currency: string): number {
  const rate = MOCK_RATES[currency] ?? 1;
  return amountUsd * rate;
}

export function formatCurrency(amountUsd: number, currency: string): string {
  const converted = convertFromUsd(amountUsd, currency);
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      maximumFractionDigits: currency === 'JPY' ? 0 : 2,
    }).format(converted);
  } catch {
    return `${converted.toFixed(2)} ${currency}`;
  }
}
