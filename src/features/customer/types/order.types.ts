import type { OrderId, CustomerId } from './common.types';

export interface Order {
  id: OrderId;
  customerId: CustomerId;
  orderDate: string;
}
