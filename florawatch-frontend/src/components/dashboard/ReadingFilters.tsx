import { FormEvent, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PlantStatus } from '../../types';
import { STATUS_META, STATUS_ORDER } from '../../utils/status';
import { Button } from '../ui/Button';

interface ReadingFiltersProps {
  deviceId?: string;
  status?: PlantStatus;
  onApply: (filters: { deviceId?: string; status?: PlantStatus }) => void;
}

export function ReadingFilters({ deviceId, status, onApply }: ReadingFiltersProps) {
  const [deviceIdInput, setDeviceIdInput] = useState(deviceId ?? '');
  const [statusInput, setStatusInput] = useState<PlantStatus | ''>(status ?? '');

  const hasActiveFilters = Boolean(deviceId || status);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onApply({
      deviceId: deviceIdInput.trim() || undefined,
      status: statusInput || undefined,
    });
  }

  function handleClear() {
    setDeviceIdInput('');
    setStatusInput('');
    onApply({});
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-3">
      <div className="flex-1">
        <label htmlFor="deviceId-filter" className="text-xs font-medium text-ink-muted">
          Device ID
        </label>
        <div className="relative mt-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
          <input
            id="deviceId-filter"
            value={deviceIdInput}
            onChange={(e) => setDeviceIdInput(e.target.value)}
            placeholder="e.g. florawatch-001"
            className="w-full rounded-lg border border-border bg-white py-2.5 pl-9 pr-3 text-sm text-ink placeholder:text-ink-faint focus:border-primary"
          />
        </div>
      </div>

      <div className="sm:w-48">
        <label htmlFor="status-filter" className="text-xs font-medium text-ink-muted">
          Status
        </label>
        <select
          id="status-filter"
          value={statusInput}
          onChange={(e) => setStatusInput(e.target.value as PlantStatus | '')}
          className="mt-1 w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-ink focus:border-primary"
        >
          <option value="">All statuses</option>
          {STATUS_ORDER.map((s) => (
            <option key={s} value={s}>
              {STATUS_META[s].label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-2">
        <Button type="submit" variant="secondary" className="w-full sm:w-auto">
          Apply
        </Button>
        {hasActiveFilters && (
          <Button type="button" variant="ghost" onClick={handleClear} aria-label="Clear filters">
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </form>
  );
}
