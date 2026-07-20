import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ExchangeRateService } from './exchange-rate.service';
import { MapsService } from './maps.service';
import { PhotosService } from './photos.service';
import { TravelpayoutsService } from './travelpayouts.service';
import { WeatherService } from './weather.service';

@Controller('integrations')
export class IntegrationsController {
  constructor(
    private readonly maps: MapsService,
    private readonly weather: WeatherService,
    private readonly travelpayouts: TravelpayoutsService,
    private readonly exchangeRate: ExchangeRateService,
    private readonly photos: PhotosService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get('weather')
  forecast(
    @Query('destination') destination: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    return this.weather.forecast(destination, startDate, endDate);
  }

  @UseGuards(JwtAuthGuard)
  @Get('maps/nearby')
  nearby(@Query('lat') lat: string, @Query('lng') lng: string, @Query('type') type: string) {
    return this.maps.nearbyPlaces(Number(lat), Number(lng), type);
  }

  @UseGuards(JwtAuthGuard)
  @Get('flights')
  flights(
    @Query('origin') origin: string,
    @Query('destination') destination: string,
    @Query('date') date: string,
  ) {
    return this.travelpayouts.searchFlights(origin, destination, date);
  }

  @UseGuards(JwtAuthGuard)
  @Get('visa')
  visa(@Query('country') country: string) {
    return this.travelpayouts.visaRequirements(country);
  }

  @UseGuards(JwtAuthGuard)
  @Get('exchange-rate')
  exchange(@Query('amount') amount: string, @Query('from') from: string, @Query('to') to: string) {
    return this.exchangeRate.convert(Number(amount), from, to);
  }

  // Public: used on the unauthenticated Landing page for destination photos.
  @Get('photos')
  photo(@Query('query') query: string) {
    return this.photos.search(query);
  }
}
