import type { IncomingMessage, ServerResponse } from 'http';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import express from 'express';
import { AppModule } from '../dist/app.module';
import { AllExceptionsFilter } from '../dist/common/filters/all-exceptions.filter';
import { ResponseInterceptor } from '../dist/common/interceptors/response.interceptor';
import { buildCorsOrigins } from '../dist/cors-origins';

// Vercel keeps warm function instances alive between invocations, so caching
// the bootstrapped Nest app here avoids re-initializing it on every request.
const expressApp = express();
// Vercel terminates TLS at its edge proxy and forwards plain HTTP with
// X-Forwarded-Proto set; without this Express (and passport's OAuth
// callback URL construction) sees every request as http://.
expressApp.set('trust proxy', 1);
let bootstrapped: Promise<void> | null = null;

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, new ExpressAdapter(expressApp));
  app.enableCors({ origin: buildCorsOrigins(), credentials: true });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.setGlobalPrefix('api');
  await app.init();
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  bootstrapped ??= bootstrap();
  await bootstrapped;
  expressApp(req, res);
}
