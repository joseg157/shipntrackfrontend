import { useMemo } from 'react';
import { useNavigate } from 'react-router';
import {
  useMaterialReactTable,
  MRT_ActionMenuItem,
  type MRT_ColumnDef,
} from 'material-react-table';
import { getDefaultMRTOptions } from '@utils/mui.util';
import BaseTable from '@components/BaseTable';

import EditIcon from '@mui/icons-material/Edit';
import EyeOffIcon from '@mui/icons-material/VisibilityOff';

import { useGetCustomers } from '../services/useGetCustomers';
import type { ListCustomerItem } from '../types/customers.types';
import { formatDateTimeOffset } from '@utils/converters';

interface CustomerTableProps {
  actions: React.ReactNode;
}

function CustomerTable({ actions }: CustomerTableProps) {
  const navigate = useNavigate();

  const { data: customers = [], isLoading, isError, isFetching } = useGetCustomers();

  const columns = useMemo<MRT_ColumnDef<ListCustomerItem>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'Id',
        filterFn: 'contains',
      },
      {
        accessorKey: 'organizationId',
        header: 'Organization Id',
        filterFn: 'contains',
      },
      {
        accessorKey: 'name',
        header: 'Name',
        filterFn: 'contains',
      },
      {
        id: 'address',
        accessorFn: (row) =>
          `${row.address?.line1} ${row.address?.city}, ${row.address?.state} ${row.address?.zipCode} ${row.address?.country}`,
        header: 'Address',
        filterFn: 'contains',
      },
      {
        accessorKey: 'contact.name',
        header: 'Main Contact',
        filterFn: 'contains',
      },
      {
        id: 'createdAt',
        accessorFn: (row) => new Date(row.createdAt),
        header: 'Created At',
        filterVariant: 'datetime-range',
        Cell: ({ cell }) => formatDateTimeOffset(cell.getValue<Date>()),
      },
    ],
    [],
  );

  const defaultTableOptions = useMemo(
    () => getDefaultMRTOptions<ListCustomerItem>({ isLoading, isError, isFetching }),
    [isLoading, isError, isFetching],
  );

  const handleNavigateToCustomerDetail = (customerId: number) => {
    navigate(`/customers/${customerId}`);
  };

  const table = useMaterialReactTable({
    ...defaultTableOptions,
    columns,
    data: customers,
    enableRowActions: true,
    renderRowActionMenuItems: ({ row, table }) => [
      <MRT_ActionMenuItem
        key="view"
        onClick={() => handleNavigateToCustomerDetail(row.original.id)}
        icon={<EyeOffIcon className="tw:text-blue-500" />}
        label="View"
        table={table}
      />,
      <MRT_ActionMenuItem
        key="edit"
        onClick={() => handleNavigateToCustomerDetail(row.original.id)}
        icon={<EditIcon />}
        label="Edit"
        table={table}
      />,
    ],
  });

  return <BaseTable table={table} actions={actions} />;
}

export { CustomerTable };
