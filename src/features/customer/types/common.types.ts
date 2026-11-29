type PK<T, B extends string> = T & { readonly __brand: B };

export type UserId = PK<number, 'UserId'>;
export type OrganizationId = PK<number, 'OrganizationId'>;
export type CustomerId = PK<number, 'CustomerId'>;
export type InvoiceId = PK<number, 'InvoiceId'>;
export type ShipmentId = PK<number, 'ShipmentId'>;
export type OrderId = PK<number, 'OrderId'>;
export type InvoicingId = PK<number, 'InvoicingId'>;
export type AddressBookEntryId = PK<number, 'AddressBookEntryId'>;

export type COMMON_STATUS = 'active' | 'inactive' | 'pending' | 'disabled';
export type AddressType = 'billing' | 'shipper' | 'consignee';

export interface Address {
  id: AddressBookEntryId;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface ContactInfo {
  name?: string;
  email?: string;
  phone?: string;
  phone2?: string;
  fax?: string;
}
