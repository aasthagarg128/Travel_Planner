import { IsDateString, IsInt, IsString, Min } from 'class-validator';

export class CreateItineraryItemDto {
  @IsInt()
  @Min(1)
  day!: number;

  @IsString()
  activity!: string;

  @IsDateString()
  startTime!: string;

  @IsDateString()
  endTime!: string;

  @IsString()
  location!: string;
}
