import { Body, Controller, Delete, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateHotelDto } from './dto/create-hotel.dto';
import { SearchHotelsDto } from './dto/search-hotels.dto';
import { HotelsService } from './hotels.service';

@UseGuards(JwtAuthGuard)
@Controller('hotels')
export class HotelsController {
  constructor(private readonly hotelsService: HotelsService) {}

  @Get('search')
  search(@Query() query: SearchHotelsDto) {
    return this.hotelsService.search(query);
  }

  @Get('trip/:tripId')
  findAllForTrip(@Param('tripId') tripId: string) {
    return this.hotelsService.findAllForTrip(tripId);
  }

  @Post('trip/:tripId')
  create(@Param('tripId') tripId: string, @Body() dto: CreateHotelDto) {
    return this.hotelsService.create(tripId, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.hotelsService.remove(id);
  }
}
