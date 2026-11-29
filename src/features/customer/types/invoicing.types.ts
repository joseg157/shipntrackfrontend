import type { InvoicingId, OrderId, CustomerId } from './common.types';
export type PAYMENT_STATUS = 'paid' | 'unpaid' | 'partial';

export interface Invoicing {
  id: InvoicingId;
  orderId: OrderId; // FK referencing the associated order
  customerId: CustomerId; // FK referencing the associated customer
  totalAmount: number; // Total amount for the invoicing
  dueDate: string; // Due date for the invoicing
}
