import { useEffect, useState } from 'react';
import { getLiveGymStatus, type LiveHoursStatus } from '../lib/hours';

export function useLiveHours(): LiveHoursStatus {
  const [status, setStatus] = useState<LiveHoursStatus>(() => getLiveGymStatus());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStatus(getLiveGymStatus());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return status;
}
