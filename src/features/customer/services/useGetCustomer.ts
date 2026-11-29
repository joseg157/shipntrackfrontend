import { useQuery } from '@tanstack/react-query';
import { getCustomer } from '@services/customers.service';
import { CUSTOMER_MANAGEMENT__KEYS } from '@utils/queryKeys';

export const useGetCustomer = (id: number) =>
  useQuery({
    queryFn: () => getCustomer(id),
    queryKey: CUSTOMER_MANAGEMENT__KEYS.GET_CUSTOMER(id),
    enabled: typeof id === 'number' && !isNaN(id),
  });
