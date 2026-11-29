import Dialog from '@mui/material/Dialog';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

import BusinessIcon from '@mui/icons-material/Business';
import { FaBuildingUser } from 'react-icons/fa6';
import { MdContactPhone } from 'react-icons/md';
import { BiBuilding } from 'react-icons/bi';

import { useForm, Form, createRHFController, validators } from '@features/form';
import SectionCard from '@components/SectionCard';

import { useCreateCustomer } from '../services/useCreateCustomer';
import type { CustomerCreateSuccessResponse, CustomerCreateInput } from '../types/customers.types';
import { states, addressTypes } from '../form.constants';
import { getStateLabel, getAddressTypeLabel } from '../form.helpers';

interface CreateCustomerDialogProps {
  open: boolean;
  onClose: () => void;
}

const RHFController = createRHFController<CustomerCreateInput>();

function CreateCustomerDialog({ open, onClose }: CreateCustomerDialogProps) {
  const navigate = useNavigate();
  const createCustomerMutation = useCreateCustomer();

  const methods = useForm<CustomerCreateInput>({
    defaultValues: {
      name: '',
      taxId: '',
      address: {
        line1: '',
        line2: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'US',
      },
      addressType: [],
      contact: {
        name: '',
        email: '',
        phone: '',
        phone2: '',
        fax: '',
      },
    },
  });

  const onCreateCustomerSuccess = (response: CustomerCreateSuccessResponse) => {
    onClose();
    toast.success('Customer created successfully.');

    if (response.customerId) {
      navigate(`/customers/${response.customerId}`);
    }
  };

  const onCancel = () => {
    methods.reset();
    onClose();
  };

  const onSubmit = (data: CustomerCreateInput) => {
    if (createCustomerMutation.isPending) return; // Prevent duplicate submissions.

    createCustomerMutation.mutate(data, {
      onSuccess: onCreateCustomerSuccess,
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <div className="tw:p-4">
        <Form
          formMethods={methods}
          onSubmit={onSubmit}
          onCancel={onCancel}
          isSubmitting={createCustomerMutation.isPending}
        >
          <div className="tw:flex tw:items-center tw:gap-2">
            <FaBuildingUser className="tw:text-4xl tw:text-blue-500" />
            <h5 className="tw:text-xl tw:font-bold">Create Customer</h5>
          </div>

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
                  validate: {
                    required: validators.required(),
                  },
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
                  validate: {
                    required: validators.required(),
                  },
                }}
              />
              <RHFController name="address.line2" componentType="textfield" label="Line 2" />
              <RHFController
                name="address.city"
                componentType="textfield"
                label="City *"
                rules={{
                  validate: {
                    required: validators.required(),
                  },
                }}
              />
              <RHFController
                name="address.state"
                componentType="autocomplete"
                label="State *"
                options={states}
                getOptionLabel={getStateLabel}
                rules={{
                  validate: {
                    required: validators.required(),
                  },
                }}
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
                rules={{
                  validate: {
                    required: validators.required(),
                  },
                }}
              />

              <div className="tw:md:col-span-2">
                <RHFController
                  name="addressType"
                  componentType="checkboxgroup"
                  label="Address Type *"
                  options={addressTypes}
                  getOptionLabel={getAddressTypeLabel}
                  rules={{
                    validate: {
                      required: validators.required(),
                    },
                  }}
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
              <RHFController name="contact.email" componentType="textfield" label="Email" />
              <RHFController name="contact.phone" componentType="textfield" label="Phone" />
              <RHFController name="contact.phone2" componentType="textfield" label="Phone 2" />
            </div>
          </SectionCard>
        </Form>
      </div>
    </Dialog>
  );
}

export { CreateCustomerDialog };
