import { NextFunction, Request, Response } from 'express';
import { ApiError } from '../utils/apiError';
import { sendError } from '../utils/apiResponse';
import { logger } from '../utils/logger';
import { env } from '../config/env';

export function notFoundHandler(req: Request, _res: Response, next: NextFunction): void {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
): void {
  if (err instanceof ApiError) {
    if (!err.isOperational) {
      logger.error(err.stack ?? err.message);
    }
    sendError(res, err.message, err.statusCode);
    return;
  }

  logger.error(err.stack ?? err.message);
  sendError(res, env.isProduction ? 'Internal server error' : err.message, 500);
}
