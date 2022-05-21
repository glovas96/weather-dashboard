import { useQuery } from 'react-query';
import { fetchWeather } from '@/services/weatherService';

export function useWeatherDetails(city) {
  return useQuery(
    ['weather', city],
    () => fetchWeather(city),
    { enabled: Boolean(city) }
  );
}