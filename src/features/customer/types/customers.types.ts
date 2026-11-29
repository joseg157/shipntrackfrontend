import type {
  CustomerId,
  // UserId,
  Address,
  AddressBookEntryId,
  AddressType,
  ContactInfo,
  COMMON_STATUS,
  OrganizationId,
} from './common.types';

// Tracks the clients or businesses placing shipping and logistics orders.

export type CUSTOMER_STATUS = COMMON_STATUS;

export interface Customer {
  id: CustomerId;
  organizationId?: OrganizationId; // Optional organization ID associated with the customer
  name: string; // Ex: "John Doe" or Company Name
  taxId?: string; // Optional tax identification number for the customer
  address: Address; // Optional if using organization address as default
  addressType: AddressType[];
  contact?: ContactInfo; // Optional contact information for the customer
  status: CUSTOMER_STATUS; // Status of the customer account

  // Fields uncontrolled by the user, managed by the system
  createdAt: string;
  updatedAt: string;
}

type AddressInput = Omit<Address, 'id'>; // shared by create/update/list

// ==================== INPUT TYPES ====================

/* Create Input */
export interface CustomerCreateInput extends Omit<
  Customer,
  'id' | 'createdAt' | 'updatedAt' | 'status' | 'address'
> {
  address: AddressInput;
}

/* Update Input */
export type CustomerUpdateInput = CustomerCreateInput;

// ==================== RESPONSE TYPES =================
export type CustomerCreateRequest = CustomerCreateInput;

type CustomerMutableFields = Omit<Customer, 'id' | 'createdAt' | 'updatedAt' | 'status'>;

type CustomerUpdateRequestAddress =
  (Partial<AddressInput> & { id: AddressBookEntryId }) | { id: AddressBookEntryId };

export type CustomerUpdateRequest = Partial<
  Omit<CustomerMutableFields, 'address' | 'addressType'>
> & {
  id: CustomerId;
  address?: CustomerUpdateRequestAddress;

  // B/c address types are updated incrementally rather than replacing the full array.
  newAddressType?: AddressType[];
  deletedAddressType?: AddressType[];
};

export interface CustomerCreateSuccessResponse {
  customerId: CustomerId;
  message: string;
}

// List for table
export interface ListCustomerItem extends Pick<
  Customer,
  'id' | 'name' | 'createdAt' | 'updatedAt'
> {
  address: AddressInput; // don't need id in the list response
  contact?: {
    name?: string;
  };
}
