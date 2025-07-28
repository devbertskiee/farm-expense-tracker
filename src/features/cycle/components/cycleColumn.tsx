import { CycleResponse } from '@/features/cycle/service/api';
import { DataTableSortedHeader } from '@/shared/components/DataTableSortedHeader';
import { Badge } from '@/shared/components/ui/badge';
import { PATH } from '@/shared/lib/path';
import { formatNumberToPeso } from '@/shared/lib/utils';
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { Calendar, CircleCheck, Loader, PiggyBank } from 'lucide-react';
import { Link } from 'react-router';
import { CycleRowActions } from './CycleRowActions';

export const cycleColumns: ColumnDef<CycleResponse>[] = [
  {
    accessorKey: 'cycle_name',
    header: ({ column, table }) => (
      <DataTableSortedHeader column={column} table={table} headerTitle='Cycle' />
    ),
    cell: ({ row }) => {
      const cycleId = row.original.id || '';
      return (
        <Link className='group ' to={PATH.toCycleExpense(cycleId)}>
          <p className='flex items-center group-hover:underline group-hover:text-red'>
            <PiggyBank className='text-accent-foreground size-8 px-1.5' />
            <span className='text-white group-hover:text-accent-foreground'>
              {row.original.cycle_name}
            </span>
          </p>
        </Link>
      );
    },
    sortingFn: 'alphanumeric'
  },
  {
    accessorKey: 'number_of_heads',
    header: '# of Heads',
    cell: ({ row }) => {
      const numberOfHeads = row.original.number_of_heads || 0;
      return <p>{numberOfHeads < 2 ? `${numberOfHeads} Head` : `${numberOfHeads} Heads`}</p>;
    }
  },
  {
    accessorKey: 'initial_capital',
    header: 'Starting Capital',
    cell: ({ row }) => {
      const capital = formatNumberToPeso(Number(row.original.initial_capital));

      return <p>{`₱ ${capital}`}</p>;
    }
  },
  {
    accessorKey: 'is_harvested',
    header: ({ column, table }) => (
      <DataTableSortedHeader column={column} table={table} headerTitle='Status' />
    ),
    cell: ({ row }) => {
      return (
        <Badge variant='outline' className='text-muted-foreground px-1.5'>
          {row.original.is_harvested ? (
            <CircleCheck className='text-accent-foreground size-4!' />
          ) : (
            <Loader className='size-4!' />
          )}
          {row.original.is_harvested ? 'Completed' : 'Ongoing'}
        </Badge>
      );
    },
    sortingFn: 'basic'
  },
  {
    accessorKey: 'purchased_date',
    header: ({ column, table }) => (
      <DataTableSortedHeader column={column} table={table} headerTitle='Date Purchased' />
    ),
    cell: ({ row }) => {
      const purchasedDate = row.original.purchased_date!;
      return (
        <p className='flex items-center gap-1'>
          <Calendar className='size-4 text-accent-foreground' />
          {format(purchasedDate, 'PPP')}
        </p>
      );
    },
    sortingFn: 'datetime'
  },

  {
    accessorKey: 'users',
    header: 'Owner',
    cell: ({ row }) => {
      return <span className='text-muted-foreground'>{row.original.users?.email}</span>;
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => <CycleRowActions row={row} />
  }
];
