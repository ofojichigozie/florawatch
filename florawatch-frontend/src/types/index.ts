export enum PlantStatus {
  HEALTHY = 'healthy',
  NEEDS_WATER = 'needs_water',
  OVERWATERED = 'overwatered',
  TEMP_STRESS = 'temp_stress',
  HUMIDITY_STRESS = 'humidity_stress',
  CRITICAL = 'critical',
}

export type ReadingIssue =
  | 'low_soil_moisture'
  | 'high_soil_moisture'
  | 'low_temperature'
  | 'high_temperature'
  | 'low_humidity'
  | 'high_humidity';

export interface Reading {
  _id: string;
  deviceId: string;
  soilMoisture: number;
  temperature: number;
  humidity: number;
  status: PlantStatus;
  issues: ReadingIssue[];
  createdAt: string;
  updatedAt: string;
}

export interface Admin {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface PaginatedResult<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ReadingFilters {
  page: number;
  limit: number;
  deviceId?: string;
  status?: PlantStatus;
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface ApiErrorEnvelope {
  success: false;
  message: string;
  errors?: Record<string, string[]> | null;
}
