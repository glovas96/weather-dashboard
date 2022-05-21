import { useQuery } from 'react-query';
import { fetchCitySuggestions } from '@/services/weatherService';

export function useCitySuggestions(query) {
  return useQuery(['citySuggestions', query], () => fetchCitySuggestions(query), {
    enabled: query?.length > 2,
    staleTime: 1000 * 60 * 5,
  });
}