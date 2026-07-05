import { Document, Types } from 'mongoose';

/**
 * Possible plant health statuses derived from a sensor reading.
 * Computed in utils/plantStatus.util.ts
 */
export enum PlantStatus {
  HEALTHY = 'healthy',
  NEEDS_WATER = 'needs_water',
  OVERWATERED = 'overwatered',
  TEMP_STRESS = 'temp_stress',
  HUMIDITY_STRESS = 'humidity_stress',
  CRITICAL = 'critical',
}

/** Individual issue codes that can contribute to a PlantStatus */
export enum ReadingIssue {
  LOW_SOIL_MOISTURE = 'low_soil_moisture',
  HIGH_SOIL_MOISTURE = 'high_soil_moisture',
  LOW_TEMPERATURE = 'low_temperature',
  HIGH_TEMPERATURE = 'high_temperature',
  LOW_HUMIDITY = 'low_humidity',
  HIGH_HUMIDITY = 'high_humidity',
}

export interface IAdmin extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  role: 'admin';
  comparePassword(candidate: string): Promise<boolean>;
  createdAt: Date;
  updatedAt: Date;
}

export interface IReading extends Document {
  _id: Types.ObjectId;
  deviceId: string;
  soilMoisture: number; // percentage 0-100
  temperature: number; // celsius
  humidity: number; // percentage 0-100
  status: PlantStatus;
  issues: ReadingIssue[];
  createdAt: Date;
  updatedAt: Date;
}

export interface JwtPayload {
  id: string;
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
