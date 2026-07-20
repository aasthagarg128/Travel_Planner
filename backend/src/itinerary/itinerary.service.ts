import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateItineraryItemDto } from './dto/create-itinerary-item.dto';
import { UpdateItineraryItemDto } from './dto/update-itinerary-item.dto';

@Injectable()
export class ItineraryService {
  constructor(private readonly prisma: PrismaService) {}

  findAllForTrip(tripId: string) {
    return this.prisma.itinerary.findMany({
      where: { tripId },
      orderBy: [{ day: 'asc' }, { startTime: 'asc' }],
    });
  }

  create(tripId: string, dto: CreateItineraryItemDto) {
    return this.prisma.itinerary.create({
      data: {
        ...dto,
        startTime: new Date(dto.startTime),
        endTime: new Date(dto.endTime),
        tripId,
      },
    });
  }

  async update(id: string, dto: UpdateItineraryItemDto) {
    await this.ensureExists(id);
    return this.prisma.itinerary.update({
      where: { id },
      data: {
        ...dto,
        startTime: dto.startTime ? new Date(dto.startTime) : undefined,
        endTime: dto.endTime ? new Date(dto.endTime) : undefined,
      },
    });
  }

  async remove(id: string) {
    await this.ensureExists(id);
    await this.prisma.itinerary.delete({ where: { id } });
    return { id };
  }

  private async ensureExists(id: string) {
    const item = await this.prisma.itinerary.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Itinerary item not found');
    return item;
  }
}
