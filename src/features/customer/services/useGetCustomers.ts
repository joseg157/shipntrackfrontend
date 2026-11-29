import { useQuery } from '@tanstack/react-query';
import { getCustomers } from '@services/customers.service';
import { CUSTOMER_MANAGEMENT__KEYS } from '@utils/queryKeys';

export const useGetCustomers = () =>
  useQuery({
    queryFn: getCustomers,
    queryKey: CUSTOMER_MANAGEMENT__KEYS.GET_CUSTOMERS(),
  });
