import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

const MOCK_RATES: Record<string, number> = { USD: 1, EUR: 0.92, GBP: 0.79, INR: 83.4, JPY: 149.8 };

@Injectable()
export class ExchangeRateService {
  constructor(private readonly config: ConfigService) {}

  private get apiKey() {
    return this.config.get<string>('integrations.exchangeRateApiKey');
  }

  async convert(amount: number, from: string, to: string) {
    if (!this.apiKey) {
      const fromRate = MOCK_RATES[from] ?? 1;
      const toRate = MOCK_RATES[to] ?? 1;
      return { amount, from, to, converted: (amount / fromRate) * toRate, mocked: true };
    }
    // TODO: call exchange rate API with this.apiKey.
    return null;
  }
}
