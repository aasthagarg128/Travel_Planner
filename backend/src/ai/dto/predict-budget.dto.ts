import { IsInt, IsString, Min } from 'class-validator';

export class PredictBudgetDto {
  @IsString()
  destination!: string;

  @IsInt()
  @Min(1)
  days!: number;

  @IsString()
  travelStyle!: string;
}
