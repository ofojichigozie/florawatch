import { api } from './api';
import { ApiEnvelope, PaginatedResult, Reading, ReadingFilters } from '../types';

export async function fetchReadings(filters: ReadingFilters): Promise<PaginatedResult<Reading>> {
  const { data } = await api.get<ApiEnvelope<PaginatedResult<Reading>>>('/readings', {
    params: filters,
  });
  return data.data;
}

export async function fetchLatestReading(deviceId?: string): Promise<Reading | null> {
  const { data } = await api.get<ApiEnvelope<Reading | null>>('/readings/latest', {
    params: deviceId ? { deviceId } : undefined,
  });
  return data.data;
}

export async function deleteReading(id: string): Promise<void> {
  await api.delete<ApiEnvelope<null>>(`/readings/${id}`);
}
