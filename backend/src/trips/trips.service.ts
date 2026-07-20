import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTripDto } from './dto/create-trip.dto';
import { UpdateTripDto } from './dto/update-trip.dto';

@Injectable()
export class TripsService {
  constructor(private readonly prisma: PrismaService) {}

  create(userId: string, dto: CreateTripDto) {
    return this.prisma.trip.create({
      data: {
        ...dto,
        startDate: new Date(dto.startDate),
        endDate: new Date(dto.endDate),
        userId,
      },
    });
  }

  findAllForUser(userId: string) {
    return this.prisma.trip.findMany({ where: { userId }, orderBy: { startDate: 'asc' } });
  }

  async findOne(userId: string, id: string) {
    const trip = await this.prisma.trip.findUnique({
      where: { id },
      include: { itinerary: true, hotels: true, expenses: true },
    });
    if (!trip) throw new NotFoundException('Trip not found');
    if (trip.userId !== userId) throw new ForbiddenException();
    return trip;
  }

  async update(userId: string, id: string, dto: UpdateTripDto) {
    await this.findOne(userId, id);
    return this.prisma.trip.update({
      where: { id },
      data: {
        ...dto,
        startDate: dto.startDate ? new Date(dto.startDate) : undefined,
        endDate: dto.endDate ? new Date(dto.endDate) : undefined,
        aiItinerary: dto.aiItinerary as Prisma.InputJsonValue | undefined,
      },
    });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id);
    await this.prisma.trip.delete({ where: { id } });
    return { id };
  }
}
