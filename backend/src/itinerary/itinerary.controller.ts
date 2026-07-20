import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateItineraryItemDto } from './dto/create-itinerary-item.dto';
import { UpdateItineraryItemDto } from './dto/update-itinerary-item.dto';
import { ItineraryService } from './itinerary.service';

@UseGuards(JwtAuthGuard)
@Controller('trips/:tripId/itinerary')
export class ItineraryController {
  constructor(private readonly itineraryService: ItineraryService) {}

  @Get()
  findAll(@Param('tripId') tripId: string) {
    return this.itineraryService.findAllForTrip(tripId);
  }

  @Post()
  create(@Param('tripId') tripId: string, @Body() dto: CreateItineraryItemDto) {
    return this.itineraryService.create(tripId, dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateItineraryItemDto) {
    return this.itineraryService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.itineraryService.remove(id);
  }
}
