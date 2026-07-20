# VoyAI

AI-first travel planning platform. Monorepo with a NestJS backend and a React (Vite) frontend.

## Structure

```
frontend/   React + TypeScript + Tailwind + Redux Toolkit + TanStack Query
backend/    NestJS + TypeScript + Prisma + PostgreSQL + Redis
```

This is a scaffold: routing, layouts, database schema, and module boundaries are all in place; most business logic (AI generation, external API integrations, OAuth) is stubbed behind clean interfaces so the app runs end-to-end locally without any third-party credentials. Swap in real API keys in `.env` to bring each piece live.

## Prerequisites

- Node.js 20+
- Docker (for local Postgres + Redis)

## Setup

```bash
cp .env.example backend/.env
cp frontend/.env.example frontend/.env

docker-compose up -d

npm install

npm run prisma:migrate

npm run dev
```

- Backend runs on http://localhost:4000
- Frontend runs on http://localhost:5173

## Notes

- The `ai` module (`backend/src/ai`) wraps five free-tier LLM providers — Groq, OpenRouter, NVIDIA NIM, Google Gemini, and HuggingFace — via `AiProviderRouter` (`backend/src/ai/providers/`). It tries each *configured* provider in `AI_PROVIDER_ORDER`, falling back to the next on failure, and returns mocked itinerary/chat/budget/packing responses only if none are configured or all fail. Add any subset of the `*_API_KEY` vars in `.env.example` to go live — no single provider is required.
- The `integrations` module returns mocked data for Google Maps, OpenWeather, Travelpayouts (flights + hotels), destination photos (Pixabay), and exchange rates when their respective keys are unset.
- Auth uses JWT access (15m) + refresh (30d) tokens with a Redis-backed refresh token store. Google/GitHub OAuth strategies are wired but inactive until client IDs/secrets are set.
- AI-generated itineraries persist to the trip record (`Trip.aiItinerary`) and are editable in the UI, not just a one-time result.
