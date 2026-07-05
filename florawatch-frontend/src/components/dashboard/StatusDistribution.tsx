import { Reading } from '../../types';
import { Card } from '../ui/Card';
import { STATUS_META, STATUS_ORDER } from '../../utils/status';

export function StatusDistribution({ readings }: { readings: Reading[] }) {
  const counts = STATUS_ORDER.map((status) => ({
    status,
    count: readings.filter((r) => r.status === status).length,
  }));

  const max = Math.max(1, ...counts.map((c) => c.count));

  return (
    <Card>
      <p className="text-xs uppercase tracking-wide text-ink-faint">Status breakdown · this page</p>
      <div className="mt-4 space-y-3">
        {counts.map(({ status, count }) => (
          <div key={status} className="flex items-center gap-3">
            <span className="w-32 shrink-0 text-sm text-ink-muted">
              {STATUS_META[status].label}
            </span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-primary-faint">
              <div
                className={`h-full rounded-full ${STATUS_META[status].dot}`}
                style={{ width: `${(count / max) * 100}%` }}
              />
            </div>
            <span className="numeric w-6 text-right text-sm text-ink">{count}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
