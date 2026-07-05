import { NextFunction, Request, Response } from 'express';
import { env } from '../config/env';
import { ApiError } from '../utils/apiError';

/**
 * Protects device-facing routes (e.g. reading ingestion). The ESP8266
 * firmware sends its key in the `x-api-key` header on every request.
 */
export function requireDeviceAuth(req: Request, _res: Response, next: NextFunction): void {
  const apiKey = req.header('x-api-key');

  if (!apiKey) {
    return next(ApiError.unauthorized('Missing x-api-key header'));
  }

  if (apiKey !== env.deviceApiKey) {
    return next(ApiError.forbidden('Invalid device API key'));
  }

  next();
}
