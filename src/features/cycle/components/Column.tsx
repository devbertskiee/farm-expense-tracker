import { CycleResponse } from '@/features/cycle/service/api';
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { RowActions } from './RowActions';

export const columns: ColumnDef<CycleResponse>[] = [
  {
    accessorKey: 'cycle_name',
    header: 'Cycle'
  },
  {
    accessorKey: 'number_of_heads',
    header: '# of Heads'
  },
  {
    accessorKey: 'initial_capital',
    header: 'Starting Capital',
    cell: ({ row }) => {
      const capital = Number(row.getValue('initial_capital')).toFixed(2);

      return <p>{`₱ ${capital}`}</p>;
    }
  },
  {
    accessorKey: 'is_harvested',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('is_harvested') as CycleResponse['is_harvested'];

      return <p>{status ? 'Harvested' : 'Ongoing'}</p>;
    }
  },
  {
    accessorKey: 'purchased_date',
    header: 'Date Purchased',
    cell: ({ row }) => {
      const purchasedDate: CycleResponse['purchased_date'] = row.getValue('purchased_date')!;
      return format(purchasedDate, 'PPP');
    }
  },
  {
    accessorKey: 'users',
    header: 'Owner',
    cell: ({ row }) => {
      const user: CycleResponse['users'] = row.getValue('users');

      return user?.email;
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => <RowActions row={row} />
  }
];
