import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class PackingListDto {
  @IsString()
  destination!: string;

  @IsInt()
  @Min(1)
  days!: number;

  @IsOptional()
  @IsString()
  activities?: string;

  @IsOptional()
  @IsString()
  medicalNeeds?: string;
}
