import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { updateCustomer } from '@services/customers.service';
import { CUSTOMER_MANAGEMENT__KEYS } from '@utils/queryKeys';

const TOAST_ID = {
  mutate: 'updating-customer',
  error: 'failed-to-update-customer',
  success: 'customer-updated-successfully',
};

export const useUpdateCustomer = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: updateCustomer,
    onMutate: () => {
      toast.info('Updating customer...', { toastId: TOAST_ID.mutate });
    },

    onError: () => {
      toast.error('Failed to update customer.', { toastId: TOAST_ID.error });

      toast.dismiss(TOAST_ID.mutate);
      toast.dismiss(TOAST_ID.success);
    },

    onSuccess: (_, variables) => {
      toast.success('Customer updated successfully.', { toastId: TOAST_ID.success });

      toast.dismiss(TOAST_ID.error);
      toast.dismiss(TOAST_ID.mutate);

      queryClient.invalidateQueries({
        queryKey: CUSTOMER_MANAGEMENT__KEYS.GET_CUSTOMER(variables.id),
      });
    },
  });

  return mutation;
};
