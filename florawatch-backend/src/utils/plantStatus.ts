import { PlantStatus, ReadingIssue } from '../types';

/**
 * Thresholds used to classify a raw sensor reading into a plant health
 * status. These are intentionally generic (suit most common houseplants)
 * and can be tuned per plant species later if the project grows to
 * support device-specific profiles.
 */
export const THRESHOLDS = {
  soilMoisture: {
    dry: 30, // below this: plant needs water
    wet: 75, // above this: soil is overwatered / poor drainage
  },
  temperature: {
    min: 15, // below this: cold stress (celsius)
    max: 32, // above this: heat stress (celsius)
  },
  humidity: {
    min: 30, // below this: air too dry
    max: 80, // above this: air too humid (risk of mold/fungus)
  },
} as const;

export interface CategorizationResult {
  status: PlantStatus;
  issues: ReadingIssue[];
}

/**
 * Determines the individual out-of-range issues present in a reading.
 */
function detectIssues(soilMoisture: number, temperature: number, humidity: number): ReadingIssue[] {
  const issues: ReadingIssue[] = [];

  if (soilMoisture < THRESHOLDS.soilMoisture.dry) {
    issues.push(ReadingIssue.LOW_SOIL_MOISTURE);
  } else if (soilMoisture > THRESHOLDS.soilMoisture.wet) {
    issues.push(ReadingIssue.HIGH_SOIL_MOISTURE);
  }

  if (temperature < THRESHOLDS.temperature.min) {
    issues.push(ReadingIssue.LOW_TEMPERATURE);
  } else if (temperature > THRESHOLDS.temperature.max) {
    issues.push(ReadingIssue.HIGH_TEMPERATURE);
  }

  if (humidity < THRESHOLDS.humidity.min) {
    issues.push(ReadingIssue.LOW_HUMIDITY);
  } else if (humidity > THRESHOLDS.humidity.max) {
    issues.push(ReadingIssue.HIGH_HUMIDITY);
  }

  return issues;
}

/**
 * Maps the detected issues to a single overall PlantStatus.
 * Priority (highest first):
 *   1. CRITICAL      - dry soil combined with heat stress (fast-acting, plant can die quickly)
 *   2. NEEDS_WATER    - soil moisture too low
 *   3. OVERWATERED    - soil moisture too high
 *   4. TEMP_STRESS    - temperature out of range
 *   5. HUMIDITY_STRESS- humidity out of range
 *   6. HEALTHY        - no issues detected
 */
function resolveStatus(issues: ReadingIssue[]): PlantStatus {
  const has = (issue: ReadingIssue) => issues.includes(issue);

  const isDry = has(ReadingIssue.LOW_SOIL_MOISTURE);
  const isHot = has(ReadingIssue.HIGH_TEMPERATURE);

  if (isDry && isHot) return PlantStatus.CRITICAL;
  if (isDry) return PlantStatus.NEEDS_WATER;
  if (has(ReadingIssue.HIGH_SOIL_MOISTURE)) return PlantStatus.OVERWATERED;
  if (has(ReadingIssue.LOW_TEMPERATURE) || isHot) return PlantStatus.TEMP_STRESS;
  if (has(ReadingIssue.LOW_HUMIDITY) || has(ReadingIssue.HIGH_HUMIDITY)) {
    return PlantStatus.HUMIDITY_STRESS;
  }

  return PlantStatus.HEALTHY;
}

/**
 * Categorizes a raw sensor reading into a plant health status + the
 * specific issues that contributed to it. Called by reading.service.ts
 * whenever a new reading is persisted.
 */
export function categorizeReading(
  soilMoisture: number,
  temperature: number,
  humidity: number,
): CategorizationResult {
  const issues = detectIssues(soilMoisture, temperature, humidity);
  const status = resolveStatus(issues);
  return { status, issues };
}
