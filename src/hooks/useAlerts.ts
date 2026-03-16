'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Alert } from '@/types';
import { POLL_INTERVAL_MS } from '@/lib/constants';

export function useAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const mountedRef = useRef(true);

  const fetchAlerts = useCallback(async () => {
    try {
      const res = await fetch('/api/alerts');
      const data = await res.json();
      if (mountedRef.current) {
        setAlerts(data.alerts ?? []);
        setLoading(false);
      }
    } catch {
      if (mountedRef.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    fetchAlerts();
    const id = setInterval(fetchAlerts, POLL_INTERVAL_MS);
    return () => {
      mountedRef.current = false;
      clearInterval(id);
    };
  }, [fetchAlerts]);

  const criticalAlerts = alerts.filter(a => a.severity === 'critical' && a.status === 'firing');

  return { alerts, criticalAlerts, loading, refresh: fetchAlerts };
}
