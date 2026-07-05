import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { sendSuccess } from '../utils/apiResponse';
import * as readingService from '../services/reading.service';
import { getIO, SOCKET_EVENTS } from '../config/socket';

/**
 * POST /api/readings
 * Called by the ESP8266 firmware. Requires x-api-key header.
 */
export const createReadingHandler = asyncHandler(async (req: Request, res: Response) => {
  const reading = await readingService.createReading(req.body);

  // Broadcast to any connected dashboards in real time
  getIO().emit(SOCKET_EVENTS.NEW_READING, reading);

  sendSuccess(res, reading, 'Reading recorded', 201);
});

/**
 * GET /api/readings
 * Admin only.
 */
export const listReadingsHandler = asyncHandler(async (req: Request, res: Response) => {
  const result = await readingService.listReadings(req.query);
  sendSuccess(res, result);
});

/**
 * GET /api/readings/latest
 * Admin only. Optional ?deviceId= filter.
 */
export const latestReadingHandler = asyncHandler(async (req: Request, res: Response) => {
  const reading = await readingService.getLatestReading(req.query.deviceId as string | undefined);
  sendSuccess(res, reading);
});

/**
 * GET /api/readings/:id
 * Admin only.
 */
export const getReadingHandler = asyncHandler(async (req: Request, res: Response) => {
  const reading = await readingService.getReadingById(req.params.id);
  sendSuccess(res, reading);
});

/**
 * DELETE /api/readings/:id
 * Admin only.
 */
export const deleteReadingHandler = asyncHandler(async (req: Request, res: Response) => {
  await readingService.deleteReading(req.params.id);
  getIO().emit(SOCKET_EVENTS.READING_DELETED, { id: req.params.id });
  sendSuccess(res, null, 'Reading deleted');
});
