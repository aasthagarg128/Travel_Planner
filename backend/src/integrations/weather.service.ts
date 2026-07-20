import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class WeatherService {
  constructor(private readonly config: ConfigService) {}

  private get apiKey() {
    return this.config.get<string>('integrations.openWeatherApiKey');
  }

  async forecast(destination: string, _startDate: string, _endDate: string) {
    if (!this.apiKey) {
      return {
        destination,
        daily: [
          { date: 'day-1', condition: 'Sunny', highC: 28, lowC: 19, rainChance: 0.05 },
          { date: 'day-2', condition: 'Partly cloudy', highC: 25, lowC: 18, rainChance: 0.2 },
          { date: 'day-3', condition: 'Rain', highC: 22, lowC: 17, rainChance: 0.8 },
        ],
        mocked: true,
      };
    }
    // TODO: call OpenWeather API with this.apiKey.
    return null;
  }
}
