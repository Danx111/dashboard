import { useEffect, useState } from 'react';
import { type OpenMeteoResponse } from '../types/DashboardTypes';

type FetchState<T> = {
  data: T | null;
  loading: boolean;
  error: Error | null;
};

export default function useFetchData() {
  const URL =
    'https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m&timezone=America%2FChicago';

  const [state, setState] = useState<FetchState<OpenMeteoResponse>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(URL);
        if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);

        const json: OpenMeteoResponse = await res.json();

        setState({
          data: json,
          loading: false,
          error: null,
        });

      } catch (err) {
        setState({
          data: null,
          loading: false,
          error: err as Error,
        });
      }
    };

    fetchData();
  }, []);

  return state; // ← Regresamos {data, loading, error}
}
