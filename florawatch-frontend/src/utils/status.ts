import { PlantStatus } from '../types';

interface StatusMeta {
  label: string;
  dot: string; // bg color class for small indicator dots
  badge: string; // bg + text classes for pill badges
}

export const STATUS_META: Record<PlantStatus, StatusMeta> = {
  [PlantStatus.HEALTHY]: {
    label: 'Healthy',
    dot: 'bg-status-healthy',
    badge: 'bg-status-healthy/10 text-status-healthy',
  },
  [PlantStatus.NEEDS_WATER]: {
    label: 'Needs water',
    dot: 'bg-status-needsWater',
    badge: 'bg-status-needsWater/10 text-status-needsWater',
  },
  [PlantStatus.OVERWATERED]: {
    label: 'Overwatered',
    dot: 'bg-status-overwatered',
    badge: 'bg-status-overwatered/10 text-status-overwatered',
  },
  [PlantStatus.TEMP_STRESS]: {
    label: 'Temp stress',
    dot: 'bg-status-tempStress',
    badge: 'bg-status-tempStress/10 text-status-tempStress',
  },
  [PlantStatus.HUMIDITY_STRESS]: {
    label: 'Humidity stress',
    dot: 'bg-status-humidityStress',
    badge: 'bg-status-humidityStress/10 text-status-humidityStress',
  },
  [PlantStatus.CRITICAL]: {
    label: 'Critical',
    dot: 'bg-status-critical',
    badge: 'bg-status-critical/10 text-status-critical',
  },
};

export const STATUS_ORDER: PlantStatus[] = [
  PlantStatus.HEALTHY,
  PlantStatus.NEEDS_WATER,
  PlantStatus.OVERWATERED,
  PlantStatus.TEMP_STRESS,
  PlantStatus.HUMIDITY_STRESS,
  PlantStatus.CRITICAL,
];
