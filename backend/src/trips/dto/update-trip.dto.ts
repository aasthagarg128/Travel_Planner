import { PartialType } from '@nestjs/mapped-types';
import { IsEnum, IsObject, IsOptional } from 'class-validator';
import { TripStatus } from '@prisma/client';
import { CreateTripDto } from './create-trip.dto';

export class UpdateTripDto extends PartialType(CreateTripDto) {
  @IsOptional()
  @IsEnum(TripStatus)
  status?: TripStatus;

  @IsOptional()
  @IsObject()
  aiItinerary?: Record<string, unknown>;
}
