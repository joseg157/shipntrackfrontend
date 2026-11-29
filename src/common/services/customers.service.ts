import { api } from '@lib/api';
import {
  type Customer,
  type CustomerCreateRequest,
  type CustomerCreateSuccessResponse,
  type CustomerUpdateRequest,
  type ListCustomerItem,
} from '@features/customer';

export const getCustomers = () =>
  api<ListCustomerItem[]>({
    method: 'GET',
    url: 'Customers',
  });

export const getCustomer = (id: number) =>
  api<Customer>({
    method: 'GET',
    url: `Customers/${id}`,
  });

export const createCustomer = (customer: CustomerCreateRequest) =>
  api<CustomerCreateSuccessResponse>({
    method: 'POST',
    url: 'Customers',
    data: customer,
  });

export const updateCustomer = (customer: CustomerUpdateRequest) =>
  api({
    method: 'PATCH',
    url: `Customers/${customer.id}`,
    data: customer,
  });
