import { useCallback, useEffect, useState } from 'react';
import { getCurrentWeather } from '../api/weather';
import { WeatherNow } from '../types';

export function useWeather() {
  const [weather, setWeather] = useState<WeatherNow | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const w = await getCurrentWeather();
      setWeather(w);
    } catch (e: any) {
      setError(e?.message ?? 'UNKNOWN_ERROR');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { weather, loading, error, refresh };
}