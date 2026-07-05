import { Trash2 } from 'lucide-react';
import { Reading } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import { formatDateTime } from '../../utils/format';
import { EmptyState } from '../ui/EmptyState';

interface ReadingsTableProps {
  readings: Reading[];
  onDelete: (reading: Reading) => void;
}

export function ReadingsTable({ readings, onDelete }: ReadingsTableProps) {
  if (readings.length === 0) {
    return (
      <EmptyState
        title="No readings found"
        description="Try adjusting your filters, or wait for the next device upload."
      />
    );
  }

  return (
    <>
      {/* Desktop table */}
      <table className="hidden w-full text-left text-sm sm:table">
        <thead>
          <tr className="border-b border-border text-xs uppercase tracking-wide text-ink-faint">
            <th className="py-2.5 pr-3 font-medium">Device</th>
            <th className="py-2.5 pr-3 font-medium">Soil</th>
            <th className="py-2.5 pr-3 font-medium">Temp</th>
            <th className="py-2.5 pr-3 font-medium">Humidity</th>
            <th className="py-2.5 pr-3 font-medium">Status</th>
            <th className="py-2.5 pr-3 font-medium">Recorded</th>
            <th className="py-2.5 pr-0 text-right font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {readings.map((reading) => (
            <tr key={reading._id} className="border-b border-border last:border-0">
              <td className="py-3 pr-3 text-ink">{reading.deviceId}</td>
              <td className="numeric py-3 pr-3 text-ink-muted">
                {reading.soilMoisture.toFixed(1)}%
              </td>
              <td className="numeric py-3 pr-3 text-ink-muted">
                {reading.temperature.toFixed(1)}°C
              </td>
              <td className="numeric py-3 pr-3 text-ink-muted">{reading.humidity.toFixed(1)}%</td>
              <td className="py-3 pr-3">
                <StatusBadge status={reading.status} />
              </td>
              <td className="py-3 pr-3 text-ink-muted">{formatDateTime(reading.createdAt)}</td>
              <td className="py-3 pr-0 text-right">
                <button
                  type="button"
                  onClick={() => onDelete(reading)}
                  className="rounded-lg p-2 text-ink-faint hover:bg-status-critical/10 hover:text-status-critical"
                  aria-label={`Delete reading from ${reading.deviceId}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile cards */}
      <ul className="flex flex-col gap-3 sm:hidden">
        {readings.map((reading) => (
          <li key={reading._id} className="rounded-lg border border-border p-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-ink">{reading.deviceId}</p>
                <p className="text-xs text-ink-faint">{formatDateTime(reading.createdAt)}</p>
              </div>
              <button
                type="button"
                onClick={() => onDelete(reading)}
                className="rounded-lg p-1.5 text-ink-faint hover:bg-status-critical/10 hover:text-status-critical"
                aria-label={`Delete reading from ${reading.deviceId}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="numeric flex gap-3 text-sm text-ink-muted">
                <span>{reading.soilMoisture.toFixed(1)}%</span>
                <span>{reading.temperature.toFixed(1)}°C</span>
                <span>{reading.humidity.toFixed(1)}%</span>
              </div>
              <StatusBadge status={reading.status} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
