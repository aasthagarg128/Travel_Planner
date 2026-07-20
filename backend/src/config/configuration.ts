export default () => ({
  port: parseInt(process.env.PORT ?? '4000', 10),
  frontendUrl: process.env.FRONTEND_URL ?? 'http://localhost:5173',
  database: {
    url: process.env.DATABASE_URL,
  },
  redis: {
    url: process.env.REDIS_URL ?? 'redis://localhost:6379',
  },
  jwt: {
    accessSecret: process.env.JWT_SECRET ?? 'dev-access-secret',
    accessExpiresIn: process.env.JWT_ACCESS_EXPIRES_IN ?? '15m',
    refreshSecret: process.env.JWT_REFRESH_SECRET ?? 'dev-refresh-secret',
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? '30d',
  },
  oauth: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID ?? '',
      clientSecret: process.env.GITHUB_CLIENT_SECRET ?? '',
    },
  },
  ai: {
    providerOrder: process.env.AI_PROVIDER_ORDER ?? 'groq,openrouter,nvidia,gemini,huggingface',
    providers: {
      groq: {
        apiKey: process.env.GROQ_API_KEY ?? '',
        model: process.env.GROQ_MODEL ?? 'llama-3.3-70b-versatile',
      },
      openRouter: {
        apiKey: process.env.OPENROUTER_API_KEY ?? '',
        model: process.env.OPENROUTER_MODEL ?? 'meta-llama/llama-3.1-8b-instruct:free',
      },
      nvidia: {
        apiKey: process.env.NVIDIA_API_KEY ?? '',
        model: process.env.NVIDIA_MODEL ?? 'meta/llama-3.1-8b-instruct',
      },
      gemini: {
        apiKey: process.env.GEMINI_API_KEY ?? '',
        model: process.env.GEMINI_MODEL ?? 'gemini-1.5-flash',
      },
      huggingFace: {
        apiKey: process.env.HUGGINGFACE_API_KEY ?? '',
        model: process.env.HUGGINGFACE_MODEL ?? 'meta-llama/Llama-3.1-8B-Instruct',
      },
    },
  },
  integrations: {
    googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY ?? '',
    openWeatherApiKey: process.env.OPENWEATHER_API_KEY ?? '',
    travelpayoutsApiToken: process.env.TRAVELPAYOUTS_API_TOKEN ?? '',
    exchangeRateApiKey: process.env.EXCHANGE_RATE_API_KEY ?? '',
    pixabayApiKey: process.env.PIXABAY_API_KEY ?? '',
  },
});
