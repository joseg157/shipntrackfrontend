import { useMutation } from '@tanstack/react-query';
import { createCustomer } from '@services/customers.service';

// DO NOT to invalidate get customers query cause we will navigate to the customer profile that was created
export const useCreateCustomer = () =>
  useMutation({
    mutationFn: createCustomer,
  });
