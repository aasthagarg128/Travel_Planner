import { IsOptional, IsString } from 'class-validator';

export class CreateHotelDto {
  @IsString()
  hotelName!: string;

  @IsOptional()
  @IsString()
  bookingReference?: string;

  @IsString()
  address!: string;
}
