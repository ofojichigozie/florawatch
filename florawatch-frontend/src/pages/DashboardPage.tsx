import { useState } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { LiveIndicator } from '../components/ui/LiveIndicator';
import { LatestReadingCard } from '../components/dashboard/LatestReadingCard';
import { StatusDistribution } from '../components/dashboard/StatusDistribution';
import { ReadingFilters } from '../components/dashboard/ReadingFilters';
import { ReadingsTable } from '../components/dashboard/ReadingsTable';
import { Card } from '../components/ui/Card';
import { Pagination } from '../components/ui/Pagination';
import { Spinner } from '../components/ui/Spinner';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { useReadings } from '../hooks/useReadings';
import { Reading } from '../types';

export function DashboardPage() {
  const {
    readings,
    latest,
    page,
    total,
    totalPages,
    isLoading,
    isLive,
    deletingId,
    filters,
    setPage,
    setFilters,
    removeReading,
  } = useReadings();

  const [pendingDelete, setPendingDelete] = useState<Reading | null>(null);

  async function handleConfirmDelete() {
    if (!pendingDelete) return;
    await removeReading(pendingDelete._id);
    setPendingDelete(null);
  }

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="mb-3 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-ink">Dashboard</h1>
          <LiveIndicator isLive={isLive} />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <LatestReadingCard reading={latest} />
          </div>
          <StatusDistribution readings={readings} />
        </div>

        <Card className="mt-4">
          <ReadingFilters
            deviceId={filters.deviceId}
            status={filters.status}
            onApply={setFilters}
          />

          <div className="mt-5">
            {isLoading ? (
              <Spinner label="Loading readings..." />
            ) : (
              <ReadingsTable readings={readings} onDelete={setPendingDelete} />
            )}
          </div>

          <Pagination page={page} totalPages={totalPages} total={total} onPageChange={setPage} />
        </Card>
      </main>

      <ConfirmDialog
        isOpen={Boolean(pendingDelete)}
        title="Delete this reading?"
        description={
          pendingDelete
            ? `This will permanently remove the ${pendingDelete.deviceId} reading from ${new Date(
                pendingDelete.createdAt,
              ).toLocaleString()}.`
            : ''
        }
        isConfirming={pendingDelete !== null && deletingId === pendingDelete._id}
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </div>
  );
}
