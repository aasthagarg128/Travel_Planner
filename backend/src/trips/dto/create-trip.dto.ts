import { IsDateString, IsNumber, IsString, Min } from 'class-validator';

export class CreateTripDto {
  @IsString()
  destination!: string;

  @IsDateString()
  startDate!: string;

  @IsDateString()
  endDate!: string;

  @IsNumber()
  @Min(0)
  budget!: number;
}
