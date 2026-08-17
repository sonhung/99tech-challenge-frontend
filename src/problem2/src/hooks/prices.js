import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query';

import { useDebouncedCallback } from '@/hooks/useDebouncedCallback';
import {
  getTokenPricesService,
  swapTokenPricesService,
} from '@/services/prices';

export function useGetTokenPrices(filters, options) {
  const { data, isLoading, isFetching, error, refetch } = useQuery({
    ...options,
    queryKey: ['token-price-list', filters],
    queryFn: () => getTokenPricesService(filters),
    placeholderData: keepPreviousData,
  });

  return {
    data: data,
    isLoading,
    isFetching,
    error,
    refetch,
  };
}

export const useSwapTokenPrice = ({ onSuccess, onError } = {}) => {
  const { mutate, isPending, error } = useMutation({
    mutationFn: async (body) => {
      const data = await swapTokenPricesService(body);
      return data;
    },
    onSuccess: (res) => {
      onSuccess?.(res);
    },
    onError: (error) => {
      onError?.(error);
    },
  });

  const doSwap = useDebouncedCallback(mutate);

  return {
    doSwap,
    isLoading: isPending,
    errorCode: error?.message,
  };
};
