import { Schema, model } from 'mongoose';
import { IReading, PlantStatus, ReadingIssue } from '../types';

const readingSchema = new Schema<IReading>(
  {
    deviceId: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    soilMoisture: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    temperature: {
      type: Number,
      required: true,
    },
    humidity: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    status: {
      type: String,
      enum: Object.values(PlantStatus),
      required: true,
      index: true,
    },
    issues: {
      type: [String],
      enum: Object.values(ReadingIssue),
      default: [],
    },
  },
  { timestamps: true },
);

readingSchema.index({ createdAt: -1 });

export const Reading = model<IReading>('Reading', readingSchema);
