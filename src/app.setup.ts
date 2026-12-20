import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { Express, Request, Response } from 'express';
import { AppModule } from './app.module.js';

let cachedHandler: ((req: Request, res: Response) => unknown) | null = null;
let initPromise: Promise<(req: Request, res: Response) => unknown> | null = null;

export async function createNestApp() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: process.env.CORS_ORIGIN
      ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim())
      : true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  return app;
}

export async function getServerlessHandler() {
  if (cachedHandler) {
    return cachedHandler;
  }
  if (!initPromise) {
    initPromise = (async () => {
      const app = await createNestApp();
      await app.init();
      const expressApp = app.getHttpAdapter().getInstance() as Express;
      cachedHandler = expressApp;
      return expressApp;
    })();
  }
  return initPromise;
}
