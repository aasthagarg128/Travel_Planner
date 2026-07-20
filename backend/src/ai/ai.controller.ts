import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AiService } from './ai.service';
import { ChatDto } from './dto/chat.dto';
import { GenerateItineraryDto } from './dto/generate-itinerary.dto';
import { PackingListDto } from './dto/packing-list.dto';
import { PredictBudgetDto } from './dto/predict-budget.dto';

@UseGuards(JwtAuthGuard)
@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('itinerary')
  generateItinerary(@Body() dto: GenerateItineraryDto) {
    return this.aiService.generateItinerary(dto);
  }

  @Post('chat')
  chat(@Body() dto: ChatDto) {
    return this.aiService.chatReply(dto);
  }

  @Post('budget')
  predictBudget(@Body() dto: PredictBudgetDto) {
    return this.aiService.predictBudget(dto);
  }

  @Post('packing-list')
  packingList(@Body() dto: PackingListDto) {
    return this.aiService.generatePackingList(dto);
  }
}
