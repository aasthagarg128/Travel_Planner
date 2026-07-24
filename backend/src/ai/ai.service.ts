import { Injectable } from '@nestjs/common';
import { AiProviderRouter } from './providers/ai-provider-router';
import { ChatDto } from './dto/chat.dto';
import { GenerateItineraryDto } from './dto/generate-itinerary.dto';
import { PackingListDto } from './dto/packing-list.dto';
import { PredictBudgetDto } from './dto/predict-budget.dto';

/**
 * Every method has a mocked fallback, used when no free-tier provider is
 * configured (see AiProviderRouter) or when a configured provider's reply
 * isn't valid JSON for the structured endpoints below.
 */
@Injectable()
export class AiService {
  constructor(private readonly router: AiProviderRouter) {}

  async generateItinerary(dto: GenerateItineraryDto) {
    const completion = await this.router.complete(
      [
        {
          role: 'system',
          content:
            'You are a travel planning assistant. Reply with ONLY valid, complete JSON matching this shape — ' +
            'no markdown code fences, no commentary before or after, and never truncate the JSON: ' +
            '{"destination": string, "startDate": string, "endDate": string, "budgetEstimate": number, ' +
            '"days": [{"day": number, "activities": string[]}], ' +
            '"hotels": [{"name": string, "pricePerNight": number}], "packingList": string[], ' +
            '"alternateDestinations": [{"name": string, "reason": string}]}. ' +
            'Each activity bullet must be a fuller 1-2 sentence description — what it is, roughly when in the day to do it, ' +
            'and a practical tip — not a terse 3-word label. For alternateDestinations, suggest 3 other places total — ' +
            'a mix of easy nearby add-on trips and alternative destinations that suit a similar budget, season, and ' +
            'interests as the requested trip — each with a one-sentence reason it fits. Keep bullets concise enough ' +
            'that the whole JSON response fits well within the token budget; it is more important that the JSON is ' +
            'complete and valid than maximally detailed.',
        },
        { role: 'user', content: this.buildItineraryPrompt(dto) },
      ],
      { maxTokens: 4096, temperature: 0.4 },
    );

    if (!completion) return this.mockItinerary(dto);

    const parsed = safeJsonParse<Record<string, unknown>>(completion.text);
    if (!parsed) return this.mockItinerary(dto);

    return { ...parsed, mocked: false, provider: completion.provider };
  }

  async chatReply(dto: ChatDto) {
    const completion = await this.router.complete([
      {
        role: 'system',
        content:
          'You are VoyAI, a friendly and concise travel assistant. Answer the traveler\'s question directly.',
      },
      { role: 'user', content: dto.message },
    ]);

    if (!completion) return this.mockChatReply(dto);
    return { reply: completion.text, mocked: false, provider: completion.provider };
  }

  async predictBudget(dto: PredictBudgetDto) {
    const completion = await this.router.complete([
      {
        role: 'system',
        content:
          'Reply with ONLY valid JSON, no markdown, no commentary: {"food": number, "taxi": number, "shopping": number, "tickets": number, "misc": number, "total": number}. All values in USD.',
      },
      {
        role: 'user',
        content: `Estimate a per-category travel budget for a ${dto.days}-day ${dto.travelStyle} trip to ${dto.destination}.`,
      },
    ]);

    if (!completion) return this.mockBudget(dto);

    const parsed = safeJsonParse<Record<string, unknown>>(completion.text);
    if (!parsed) return this.mockBudget(dto);

    return { ...parsed, mocked: false, provider: completion.provider };
  }

  async generatePackingList(dto: PackingListDto) {
    const completion = await this.router.complete([
      {
        role: 'system',
        content:
          'Reply with ONLY valid JSON, no markdown, no commentary: {"destination": string, "items": string[]}.',
      },
      {
        role: 'user',
        content: `Generate a packing list for a ${dto.days}-day trip to ${dto.destination}. Activities: ${dto.activities ?? 'general sightseeing'}. Medical needs: ${dto.medicalNeeds ?? 'none'}.`,
      },
    ]);

    if (!completion) return this.mockPackingList(dto);

    const parsed = safeJsonParse<Record<string, unknown>>(completion.text);
    if (!parsed) return this.mockPackingList(dto);

    return { ...parsed, mocked: false, provider: completion.provider };
  }

  private buildItineraryPrompt(dto: GenerateItineraryDto): string {
    return [
      `Plan a trip to ${dto.destination} from ${dto.startDate} to ${dto.endDate}.`,
      `Budget: ${dto.budget}.`,
      dto.interests?.length ? `Interests: ${dto.interests.join(', ')}.` : '',
      dto.accommodation ? `Accommodation preference: ${dto.accommodation}.` : '',
      dto.transport ? `Transport preference: ${dto.transport}.` : '',
      dto.diet ? `Dietary needs: ${dto.diet}.` : '',
      dto.accessibility ? `Accessibility needs: ${dto.accessibility}.` : '',
      'Return a day-by-day itinerary with descriptive activities, hotels, and a packing list.',
    ]
      .filter(Boolean)
      .join(' ');
  }

  private mockItinerary(dto: GenerateItineraryDto) {
    return {
      destination: dto.destination,
      startDate: dto.startDate,
      endDate: dto.endDate,
      budgetEstimate: dto.budget,
      days: [
        {
          day: 1,
          activities: [
            `Arrive in ${dto.destination} in the morning and check in to your hotel — take the afternoon easy to adjust to the new time zone before exploring.`,
            'In the late afternoon, take a relaxed walk through the neighborhood around your hotel to get your bearings; look for a well-reviewed local spot for an early dinner.',
            'Turn in early tonight so you have plenty of energy for sightseeing tomorrow.',
          ],
        },
        {
          day: 2,
          activities: [
            'Start the morning at the city\'s top-rated landmark before the midday crowds arrive — arriving right at opening time is the best way to beat the lines.',
            'For lunch, seek out a local specialty rather than the closest option to the landmark; ask your hotel staff for a nearby favorite.',
            'Spend the evening on a relaxed walking tour of the historic district, pacing yourself so you can stop for photos and a coffee break along the way.',
          ],
        },
      ],
      hotels: [{ name: 'Recommended Central Hotel', pricePerNight: Math.round(dto.budget / 10) }],
      packingList: ['Passport', 'Weather-appropriate clothing', 'Phrasebook / translation app'],
      alternateDestinations: [
        {
          name: `A day trip from ${dto.destination}`,
          reason: 'A nearby town or natural landmark makes an easy add-on if you have an extra day to spare.',
        },
        {
          name: 'A similar-budget alternative',
          reason: `Worth comparing against ${dto.destination} if you want similar experiences at a comparable cost.`,
        },
        {
          name: 'A same-season alternative',
          reason: 'Consider this if you want comparable weather and activities without a very different flight cost.',
        },
      ],
      mocked: true,
    };
  }

  private mockChatReply(dto: ChatDto) {
    return {
      reply: `(mocked) Here's a suggestion related to: "${dto.message}". Configure a free AI provider key (Groq, OpenRouter, NVIDIA, Gemini, or HuggingFace) to get real responses.`,
      mocked: true,
    };
  }

  private mockBudget(dto: PredictBudgetDto) {
    const perDay = dto.travelStyle === 'luxury' ? 250 : dto.travelStyle === 'budget' ? 60 : 120;
    const total = perDay * dto.days;
    return {
      food: Math.round(total * 0.35),
      taxi: Math.round(total * 0.15),
      shopping: Math.round(total * 0.2),
      tickets: Math.round(total * 0.2),
      misc: Math.round(total * 0.1),
      total,
      mocked: true,
    };
  }

  private mockPackingList(dto: PackingListDto) {
    return {
      destination: dto.destination,
      items: [
        'Passport / ID',
        'Travel adapter',
        'Comfortable walking shoes',
        'Weather-appropriate clothing',
        dto.medicalNeeds ? `Medical: ${dto.medicalNeeds}` : 'Basic first-aid kit',
      ],
      mocked: true,
    };
  }
}

/** Extracts and parses the first JSON object/array in a model's reply, tolerating stray prose or markdown fences. */
function safeJsonParse<T>(text: string): T | null {
  const match = text.match(/[{[][\s\S]*[}\]]/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]) as T;
  } catch {
    return null;
  }
}
