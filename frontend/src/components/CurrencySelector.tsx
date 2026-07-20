import { useCurrency } from '@/hooks/useCurrency';

export function CurrencySelector({ className }: { className?: string }) {
  const { currency, setCurrency, supportedCurrencies } = useCurrency();

  return (
    <select
      value={currency}
      onChange={(e) => setCurrency(e.target.value)}
      aria-label="Currency"
      className={
        className ??
        'h-10 rounded-md border border-slate-300 bg-transparent px-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:border-slate-700'
      }
    >
      {supportedCurrencies.map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </select>
  );
}
