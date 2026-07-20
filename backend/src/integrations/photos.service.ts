import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export interface DestinationPhoto {
  url: string | null;
  photographer: string | null;
  mocked: boolean;
}

@Injectable()
export class PhotosService {
  private readonly logger = new Logger(PhotosService.name);

  constructor(private readonly config: ConfigService) {}

  private get apiKey() {
    return this.config.get<string>('integrations.pixabayApiKey');
  }

  async search(query: string): Promise<DestinationPhoto> {
    if (!this.apiKey || !query) {
      return { url: null, photographer: null, mocked: true };
    }

    const params = new URLSearchParams({
      key: this.apiKey,
      q: query,
      image_type: 'photo',
      orientation: 'horizontal',
      safesearch: 'true',
      per_page: '3',
    });

    try {
      const response = await fetch(`https://pixabay.com/api/?${params}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      const hit = data?.hits?.[0];
      if (!hit) return { url: null, photographer: null, mocked: true };

      return {
        url: hit.largeImageURL ?? hit.webformatURL ?? null,
        photographer: hit.user ?? null,
        mocked: false,
      };
    } catch (error) {
      this.logger.warn(
        `Pixabay photo search failed for "${query}": ${error instanceof Error ? error.message : error}`,
      );
      return { url: null, photographer: null, mocked: true };
    }
  }
}
