import { useEffect, useMemo, useState } from 'react';
import { useParams, Navigate } from 'react-router';
import { toast } from 'react-toastify';
import { isAxiosError } from '@lib/api';

import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Skeleton from '@mui/material/Skeleton';

import BusinessIcon from '@mui/icons-material/Business';
import { MdContactPhone } from 'react-icons/md';
import { BiBuilding } from 'react-icons/bi';

import { toInt } from '@utils/converters';
import { useForm, Form, createRHFController, validators, getDirtyValues } from '@features/form';
import SectionCard from '@components/SectionCard';

import { useGetCustomer } from '../services/useGetCustomer';
import { useUpdateCustomer } from '../services/useUpdateCustomer';
import type { CustomerUpdateInput, CustomerUpdateRequest } from '../types/customers.types';

import { states, addressTypes } from '../form.constants';
import { getStateLabel, getAddressTypeLabel } from '../form.helpers';

const RHFController = createRHFController<CustomerUpdateInput>();

const TABS = {
  MAIN: 0,
  ADDRESSES: 1,
  CONTACTS: 2,
  TEMPLATES: 3,
};

const tabs = [
  { value: TABS.MAIN, label: 'Main' },
  { value: TABS.ADDRESSES, label: 'Addresses' },
  { value: TABS.CONTACTS, label: 'Contacts' },
  { value: TABS.TEMPLATES, label: 'Order Templates' },
];

function CustomerProfile() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState(TABS.MAIN);

  const customerId = useMemo(() => toInt(id ?? ''), [id]);
  const { data: customer, isLoading, isError, isFetching, error } = useGetCustomer(customerId);
  const { mutate: updateCustomer, isPending } = useUpdateCustomer();

  const methods = useForm<CustomerUpdateInput>({
    values: {
      name: customer?.name ?? '',
      taxId: customer?.taxId ?? '',
      addressType: customer?.addressType ?? [],
      address: {
        line1: customer?.address.line1 ?? '',
        line2: customer?.address.line2 ?? '',
        city: customer?.address.city ?? '',
        state: customer?.address.state ?? '',
        zipCode: customer?.address.zipCode ?? '',
        country: customer?.address.country ?? '',
      },
      contact: customer?.contact ?? undefined,
    },
  });

  useEffect(() => {
    if (isNaN(customerId)) {
      toast.error('Invalid customer ID');
    }
  }, [customerId, error]);

  const onSubmit = (data: CustomerUpdateInput) => {
    if (isPending) return;
    if (customer == null) return;

    const dirtyValues = getDirtyValues(methods.formState.dirtyFields, data, customer);

    if (Object.keys(dirtyValues).length === 0) {
      toast.info('No changes to save.', { toastId: 'no-changes-to-save' });
      return;
    }

    const addressRequest: CustomerUpdateRequest['address'] =
      dirtyValues.address || dirtyValues.addressType
        ? { id: customer.address.id, ...dirtyValues.address }
        : undefined;

    const request: CustomerUpdateRequest = {
      id: customer.id,
      organizationId: dirtyValues.organizationId,
      name: dirtyValues.name,
      taxId: dirtyValues.taxId,
      contact: dirtyValues.contact,
      address: addressRequest,
      newAddressType:
        dirtyValues.addressType?.added.length === 0 ? undefined : dirtyValues.addressType?.added,
      deletedAddressType:
        dirtyValues.addressType?.removed.length === 0
          ? undefined
          : dirtyValues.addressType?.removed,
    };

    updateCustomer(request);
  };

  const onTabChange = (_: React.SyntheticEvent, value: number) => {
    if (methods.formState.isDirty) {
      toast.error('Please save or discard your changes before switching tabs.');
      return;
    }

    setActiveTab(value);
  };

  if (isNaN(customerId) || (isAxiosError(error) && error.response?.status === 404)) {
    return <Navigate to="/customers" replace />;
  }

  let content;
  if (isLoading) {
    content = (
      <div className="tw:grid tw:md:grid-cols-2">
        <div className="tw:space-y-4">
          <SectionCard
            title="Customer Details"
            icon={<BiBuilding className="tw:text-2xl tw:text-blue-500" />}
          >
            <div className="tw:grid tw:gap-4 tw:md:grid-cols-2">
              <Skeleton variant="rectangular" height={48} />
              <Skeleton variant="rectangular" height={48} />
            </div>
          </SectionCard>
          <SectionCard
            title="Address"
            icon={<BusinessIcon fontSize="small" className="tw:text-2xl tw:text-green-500" />}
          >
            <div className="tw:grid tw:gap-4 tw:md:grid-cols-2">
              <Skeleton variant="rectangular" height={48} />
              <Skeleton variant="rectangular" height={48} />
              <Skeleton variant="rectangular" height={48} />
              <Skeleton variant="rectangular" height={48} />
              <Skeleton variant="rectangular" height={48} />
              <Skeleton variant="rectangular" height={48} />

              <div className="tw:md:col-span-2">
                <Skeleton variant="rectangular" height={48} />
              </div>
            </div>
          </SectionCard>

          <SectionCard
            title="Contact Information"
            icon={<MdContactPhone fontSize="small" className="tw:text-2xl tw:text-purple-500" />}
          >
            <div className="tw:grid tw:gap-4 tw:md:grid-cols-2">
              <Skeleton variant="rectangular" height={48} />
              <Skeleton variant="rectangular" height={48} />

              <Skeleton variant="rectangular" height={48} />
              <Skeleton variant="rectangular" height={48} />
            </div>
          </SectionCard>
        </div>
      </div>
    );
  } else if (isError || !customer) {
    content = (
      <div className="tw:grid tw:md:grid-cols-2">
        <div className="tw:space-y-4">
          <SectionCard
            title="Customer Details"
            icon={<BiBuilding className="tw:text-2xl tw:text-blue-500" />}
          >
            <div className="tw:text-red-500">Failed to load customer.</div>
          </SectionCard>
          <SectionCard
            title="Address"
            icon={<BusinessIcon fontSize="small" className="tw:text-2xl tw:text-green-500" />}
          >
            <div className="tw:text-red-500">Failed to load customer.</div>
          </SectionCard>

          <SectionCard
            title="Contact Information"
            icon={<MdContactPhone fontSize="small" className="tw:text-2xl tw:text-purple-500" />}
          >
            <div className="tw:text-red-500">Failed to load customer.</div>
          </SectionCard>
        </div>
      </div>
    );
  } else {
    content = (
      <div className="tw:grid tw:md:grid-cols-2">
        <Form
          formMethods={methods}
          onSubmit={onSubmit}
          isSubmitting={isPending}
          isRefreshing={isFetching}
        >
          <SectionCard
            title="Customer Details"
            icon={<BiBuilding className="tw:text-2xl tw:text-blue-500" />}
          >
            <div className="tw:grid tw:gap-4 tw:md:grid-cols-2">
              <RHFController
                name="name"
                componentType="textfield"
                label="Name *"
                rules={{
                  validate: { required: validators.required() },
                }}
              />

              <RHFController name="taxId" componentType="textfield" label="Tax ID" />
            </div>
          </SectionCard>

          <SectionCard
            title="Address"
            icon={<BusinessIcon fontSize="small" className="tw:text-2xl tw:text-green-500" />}
          >
            <div className="tw:grid tw:gap-4 tw:md:grid-cols-2">
              <RHFController
                name="address.line1"
                componentType="textfield"
                label="Line 1 *"
                rules={{
                  validate: { required: validators.required() },
                }}
              />
              <RHFController name="address.line2" componentType="textfield" label="Line 2" />
              <RHFController
                name="address.city"
                componentType="textfield"
                label="City *"
                rules={{ validate: { required: validators.required() } }}
              />
              <RHFController
                name="address.state"
                componentType="autocomplete"
                label="State *"
                options={states}
                getOptionLabel={getStateLabel}
                rules={{ validate: { required: validators.required() } }}
              />
              <RHFController
                name="address.zipCode"
                componentType="textfield"
                label="Zip Code *"
                rules={{
                  validate: {
                    required: validators.required(),
                    zipCode: validators.zipCode(
                      'Please enter a valid zip code (e.g., 12345 or 12345-6789)',
                    ),
                  },
                }}
              />
              <RHFController
                name="address.country"
                componentType="textfield"
                label="Country *"
                rules={{ validate: { required: validators.required() } }}
              />

              <div className="tw:md:col-span-2">
                <RHFController
                  name="addressType"
                  componentType="checkboxgroup"
                  label="Address Type *"
                  options={addressTypes}
                  getOptionLabel={getAddressTypeLabel}
                  rules={{ validate: { required: validators.required() } }}
                />
              </div>
            </div>
          </SectionCard>

          <SectionCard
            title="Primary Contact"
            icon={<MdContactPhone fontSize="small" className="tw:text-2xl tw:text-orange-500" />}
          >
            <div className="tw:grid tw:gap-4 tw:md:grid-cols-2">
              <RHFController name="contact.name" componentType="textfield" label="Contact Name" />
              <RHFController
                name="contact.email"
                componentType="textfield"
                label="Email"
                rules={{
                  validate: {
                    email: validators.email(),
                  },
                }}
              />
              <RHFController name="contact.phone" componentType="textfield" label="Phone" />
              <RHFController name="contact.phone2" componentType="textfield" label="Phone 2" />
            </div>
          </SectionCard>
        </Form>
      </div>
    );
  }

  return (
    <div className="tw:space-y-4">
      <Tabs value={activeTab} onChange={onTabChange}>
        {tabs.map((tab) => (
          <Tab className="tw:font-semibold" key={tab.value} label={tab.label} />
        ))}
      </Tabs>

      {content}
    </div>
  );
}

export { CustomerProfile };
