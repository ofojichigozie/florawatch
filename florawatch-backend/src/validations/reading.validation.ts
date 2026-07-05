import { z } from 'zod';

export const createReadingSchema = z.object({
  body: z.object({
    deviceId: z.string().min(1, 'deviceId is required'),
    soilMoisture: z.number().min(0).max(100),
    temperature: z.number().min(-40).max(85),
    humidity: z.number().min(0).max(100),
  }),
});

export const listReadingsSchema = z.object({
  query: z.object({
    page: z.string().optional(),
    limit: z.string().optional(),
    deviceId: z.string().optional(),
    status: z.string().optional(),
    from: z.string().optional(),
    to: z.string().optional(),
  }),
});

export const readingIdParamSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Reading id is required'),
  }),
});

export type CreateReadingInput = z.infer<typeof createReadingSchema>['body'];
export type ListReadingsQuery = z.infer<typeof listReadingsSchema>['query'];
