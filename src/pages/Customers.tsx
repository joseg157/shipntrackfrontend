import { useState } from 'react';

import Button from '@mui/material/Button';

import AddOutlinedIcon from '@mui/icons-material/AddOutlined';

import DocumentTitle from '@components/DocumentTitle';
import { CustomerTable, CreateCustomerDialog } from '@features/customer';

function Customers() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const handleOpenCreateDialog = () => {
    setIsCreateDialogOpen(true);
  };

  const handleCloseCreateDialog = () => {
    setIsCreateDialogOpen(false);
  };

  return (
    <div>
      <DocumentTitle documentTitle="Customers" title="Customers" />
      <p className="tw:mb-2 tw:text-gray-600">
        Manage your customers and their contact information.
      </p>

      <CustomerTable
        actions={
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddOutlinedIcon />}
            onClick={handleOpenCreateDialog}
          >
            Add Customer
          </Button>
        }
      />

      <CreateCustomerDialog open={isCreateDialogOpen} onClose={handleCloseCreateDialog} />
    </div>
  );
}

export default Customers;
