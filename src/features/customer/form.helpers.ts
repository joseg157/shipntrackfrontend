import { STATES } from '@utils/constants';

import type { AddressType } from './types/common.types';

export const getAddressTypeLabel = (addressType: AddressType) => {
  switch (addressType) {
    case 'billing':
      return 'Billing';
    case 'shipper':
      return 'Shipper';
    case 'consignee':
      return 'Consignee';
    default:
      return '';
  }
};

export const getStateLabel = (state: string) =>
  STATES[state] ? `${state} - ${STATES[state]}` : '';
