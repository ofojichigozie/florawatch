import { FilterQuery } from 'mongoose';
import { Reading } from '../models/reading.model';
import { categorizeReading } from '../utils/plantStatus';
import { ApiError } from '../utils/apiError';
import { IReading, PaginatedResult } from '../types';
import { CreateReadingInput, ListReadingsQuery } from '../validations/reading.validation';

export async function createReading(input: CreateReadingInput): Promise<IReading> {
  const { deviceId, soilMoisture, temperature, humidity } = input;
  const { status, issues } = categorizeReading(soilMoisture, temperature, humidity);

  const reading = await Reading.create({
    deviceId,
    soilMoisture,
    temperature,
    humidity,
    status,
    issues,
  });

  return reading;
}

export async function listReadings(query: ListReadingsQuery): Promise<PaginatedResult<IReading>> {
  const page = Math.max(Number(query.page ?? 1), 1);
  const limit = Math.min(Math.max(Number(query.limit ?? 20), 1), 100);
  const skip = (page - 1) * limit;

  const filter: FilterQuery<IReading> = {};

  if (query.deviceId) filter.deviceId = query.deviceId;
  if (query.status) filter.status = query.status;

  if (query.from || query.to) {
    filter.createdAt = {};
    if (query.from) filter.createdAt.$gte = new Date(query.from);
    if (query.to) filter.createdAt.$lte = new Date(query.to);
  }

  const [data, total] = await Promise.all([
    Reading.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Reading.countDocuments(filter),
  ]);

  return {
    data,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit) || 1,
  };
}

export async function getReadingById(id: string): Promise<IReading> {
  const reading = await Reading.findById(id);
  if (!reading) {
    throw ApiError.notFound('Reading not found');
  }
  return reading;
}

export async function getLatestReading(deviceId?: string): Promise<IReading | null> {
  const filter: FilterQuery<IReading> = deviceId ? { deviceId } : {};
  return Reading.findOne(filter).sort({ createdAt: -1 });
}

export async function deleteReading(id: string): Promise<void> {
  const reading = await Reading.findByIdAndDelete(id);
  if (!reading) {
    throw ApiError.notFound('Reading not found');
  }
}
