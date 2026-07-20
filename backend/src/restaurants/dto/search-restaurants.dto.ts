import { Type } from 'class-transformer';
import { IsBoolean, IsIn, IsOptional, IsString } from 'class-validator';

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
}
