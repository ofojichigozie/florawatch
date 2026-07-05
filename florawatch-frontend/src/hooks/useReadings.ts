import { useCallback, useEffect, useState } from 'react';
import { PlantStatus, Reading } from '../types';
import * as readingService from '../services/reading.service';
import { connectSocket, SOCKET_EVENTS } from '../services/socket.service';
import { notify } from '../utils/notify';
import { getErrorMessage } from '../utils/errors';
import { DEFAULT_PAGE, DEFAULT_PAGE_LIMIT } from '../utils/constants';

interface Filters {
  deviceId?: string;
  status?: PlantStatus;
}

/**
 * UI components never call reading.service directly - they go through
 * this hook, which owns the list + latest reading + pagination state.
 */
export function useReadings() {
  const [readings, setReadings] = useState<Reading[]>([]);
  const [latest, setLatest] = useState<Reading | null>(null);
  const [filters, setFiltersState] = useState<Filters>({});
  const [page, setPage] = useState(DEFAULT_PAGE);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isLive, setIsLive] = useState(false);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const [readingsResult, latestReading] = await Promise.all([
        readingService.fetchReadings({ page, limit: DEFAULT_PAGE_LIMIT, ...filters }),
        readingService.fetchLatestReading(filters.deviceId),
      ]);

      setReadings(readingsResult.data);
      setTotal(readingsResult.total);
      setTotalPages(readingsResult.totalPages);
      setLatest(latestReading);
    } catch (error) {
      notify.error(getErrorMessage(error, 'Failed to load readings'));
    } finally {
      setIsLoading(false);
    }
  }, [page, filters]);

  useEffect(() => {
    load();
  }, [load]);

  // Live updates: a matching new reading or any delete triggers a
  // refetch of the current page + latest reading. Refetching (rather
  // than splicing the socket payload into local state) keeps
  // pagination, totals, and the status breakdown always consistent
  // with the server, at negligible cost given readings arrive every
  // few minutes at most.
  useEffect(() => {
    const socket = connectSocket();

    const handleConnect = () => setIsLive(true);
    const handleDisconnect = () => setIsLive(false);

    const handleNewReading = (reading: Reading) => {
      const matchesDevice = !filters.deviceId || reading.deviceId === filters.deviceId;
      const matchesStatus = !filters.status || reading.status === filters.status;
      if (matchesDevice && matchesStatus) {
        load();
      }
    };

    const handleReadingDeleted = () => {
      load();
    };

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on(SOCKET_EVENTS.NEW_READING, handleNewReading);
    socket.on(SOCKET_EVENTS.READING_DELETED, handleReadingDeleted);

    setIsLive(socket.connected);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off(SOCKET_EVENTS.NEW_READING, handleNewReading);
      socket.off(SOCKET_EVENTS.READING_DELETED, handleReadingDeleted);
    };
  }, [filters, load]);

  const setFilters = useCallback((next: Filters) => {
    setFiltersState(next);
    setPage(DEFAULT_PAGE); // filtering always resets pagination
  }, []);

  const removeReading = useCallback(
    async (id: string) => {
      setDeletingId(id);
      try {
        await readingService.deleteReading(id);
        notify.success('Reading deleted');
        await load();
      } catch (error) {
        notify.error(getErrorMessage(error, 'Failed to delete reading'));
      } finally {
        setDeletingId(null);
      }
    },
    [load],
  );

  return {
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
    refresh: load,
  };
}
