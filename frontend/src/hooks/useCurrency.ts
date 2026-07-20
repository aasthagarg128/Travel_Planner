import { formatCurrency, SUPPORTED_CURRENCIES } from '@/lib/currency';
import { tokenStorage } from '@/lib/tokenStorage';
import { usersService } from '@/services/usersService';
import { setCurrency as setCurrencyAction } from '@/store/currencySlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function useCurrency() {
  const dispatch = useAppDispatch();
  const currency = useAppSelector((state) => state.currency.currency);

  const setCurrency = (next: string) => {
    dispatch(setCurrencyAction(next));
    if (tokenStorage.getAccessToken()) {
      usersService.update({ preferredCurrency: next }).catch(() => undefined);
    }
  };

  const format = (amountUsd: number) => formatCurrency(amountUsd, currency);

  return { currency, setCurrency, format, supportedCurrencies: SUPPORTED_CURRENCIES };
}
