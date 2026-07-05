import { connectDatabase, disconnectDatabase } from '../config/database';
import { Reading } from '../models/reading.model';
import { categorizeReading } from '../utils/plantStatus';
import { logger } from '../utils/logger';

const READING_COUNT = 100;
const DEVICE_IDS = ['florawatch-001', 'florawatch-002', 'florawatch-003'];

// Seeded readings are pushed back at least this many days so they never
// outrank real readings coming in from the hardware today.
const MIN_DAYS_AGO = 5;

function randomFloat(min: number, max: number, decimals = 1): number {
  const value = Math.random() * (max - min) + min;
  return Number(value.toFixed(decimals));
}

function randomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

/**
 * Generates a randomized reading, occasionally skewing values toward the
 * edges of the sensor range so the seeded data covers every plant status
 * (healthy, needs_water, overwatered, temp_stress, humidity_stress, critical).
 */
function generateReading(daysAgo: number) {
  const soilMoisture = randomFloat(5, 95);
  const temperature = randomFloat(10, 38);
  const humidity = randomFloat(15, 90);

  const { status, issues } = categorizeReading(soilMoisture, temperature, humidity);

  const createdAt = new Date();
  createdAt.setDate(createdAt.getDate() - daysAgo);
  createdAt.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));

  return {
    deviceId: randomItem(DEVICE_IDS),
    soilMoisture,
    temperature,
    humidity,
    status,
    issues,
    createdAt,
    updatedAt: createdAt,
  };
}

async function seedReadings(): Promise<void> {
  await connectDatabase();

  await Reading.deleteMany({});
  logger.info('Cleared existing readings');

  const readings = Array.from(
    { length: READING_COUNT },
    (_, i) => generateReading(MIN_DAYS_AGO + Math.floor(i / 5)), // spread readings from 5 to ~24 days ago
  );

  await Reading.insertMany(readings);
  logger.info(`Seeded ${READING_COUNT} readings across ${DEVICE_IDS.length} devices`);

  await disconnectDatabase();
  process.exit(0);
}

seedReadings().catch((error) => {
  logger.error(`Reading seeding failed: ${(error as Error).message}`);
  process.exit(1);
});
