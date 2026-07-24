import { Type } from 'class-transformer';
import { IsBoolean, IsIn, IsLatitude, IsLongitude, IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export class SearchRestaurantsDto {
  @IsOptional()
  @IsString()
  cuisine?: string;

  @IsOptional()
  @IsIn(['$', '$$', '$$$', '$$$$'])
  price?: string;

  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  openNow?: boolean;

  @IsOptional()
  @IsIn(['vegetarian', 'vegan', 'halal', 'jain'])
  dietary?: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @IsLatitude()
  lat?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @IsLongitude()
  lng?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(100)
  @Max(50000)
  radiusMeters?: number;
}
