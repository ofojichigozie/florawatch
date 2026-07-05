import { Droplets, Thermometer, Wind } from 'lucide-react';
import { Reading } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import { Card } from '../ui/Card';
import { formatRelativeTime } from '../../utils/format';

function Readout({
  icon,
  label,
  value,
  unit,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
        {icon}
      </div>
      <div>
        <p className="text-xs text-ink-muted">{label}</p>
        <p className="numeric text-xl font-semibold text-ink">
          {value}
          <span className="ml-1 text-sm font-normal text-ink-faint">{unit}</span>
        </p>
      </div>
    </div>
  );
}

export function LatestReadingCard({ reading }: { reading: Reading | null }) {
  if (!reading) {
    return (
      <Card>
        <p className="text-sm text-ink-muted">
          No readings yet. Once the device sends data, its live status will appear here.
        </p>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wide text-ink-faint">Latest reading</p>
          <p className="mt-0.5 text-sm font-medium text-ink">{reading.deviceId}</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <StatusBadge status={reading.status} />
          <span className="text-xs text-ink-faint">{formatRelativeTime(reading.createdAt)}</span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Readout
          icon={<Droplets className="h-5 w-5" />}
          label="Soil moisture"
          value={reading.soilMoisture.toFixed(1)}
          unit="%"
        />
        <Readout
          icon={<Thermometer className="h-5 w-5" />}
          label="Temperature"
          value={reading.temperature.toFixed(1)}
          unit="°C"
        />
        <Readout
          icon={<Wind className="h-5 w-5" />}
          label="Humidity"
          value={reading.humidity.toFixed(1)}
          unit="%"
        />
      </div>
    </Card>
  );
}
