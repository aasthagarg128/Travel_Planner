import { Module } from '@nestjs/common';
import { ExchangeRateService } from './exchange-rate.service';
import { IntegrationsController } from './integrations.controller';
import { MapsService } from './maps.service';
import { PhotosService } from './photos.service';
import { TravelpayoutsService } from './travelpayouts.service';
import { WeatherService } from './weather.service';

@Module({
  controllers: [IntegrationsController],
  providers: [MapsService, WeatherService, TravelpayoutsService, ExchangeRateService, PhotosService],
  exports: [MapsService, WeatherService, TravelpayoutsService, ExchangeRateService, PhotosService],
})
export class IntegrationsModule {}
