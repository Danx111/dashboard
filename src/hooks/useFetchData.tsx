import { useEffect, useState } from 'react';
import { type OpenMeteoResponse } from '../types/DashboardTypes';

type FetchState<T> = {
  data: T | null;
  loading: boolean;
  error: Error | null;
};

const CITY_COORDS: Record<string, { latitude: number; longitude: number }> = {
  'Guayaquil': { latitude: -2.1962, longitude: -79.8862 },
  'Quito': { latitude: -0.1807, longitude: -78.4678 },
  'Cuenca': { latitude: -2.9006, longitude: -79.0045 },
  'Manta': { latitude: -0.9471, longitude: -80.7080 },
};

export default function useFetchData(selectedOption: string | null) {
  const URL =
    'https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m&current=temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature&timezone=America%2FChicago';
  const [state, setState] = useState<FetchState<OpenMeteoResponse>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const cityKey =
          selectedOption && CITY_COORDS[selectedOption]
            ? selectedOption
            : 'Guayaquil';

        const cityConfig = CITY_COORDS[cityKey];

        const URL2 = `https://api.open-meteo.com/v1/forecast?latitude=${cityConfig.latitude}&longitude=${cityConfig.longitude}&hourly=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m&current=temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature&timezone=auto`;

        const res = await fetch(URL2);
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
  }, [selectedOption]);

  return state;
}
