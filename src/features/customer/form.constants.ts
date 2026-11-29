import { STATES } from '@utils/constants';

import type { AddressType } from './types/common.types';

export const addressTypes: AddressType[] = ['shipper', 'consignee', 'billing'];
export const states = Object.keys(STATES);
