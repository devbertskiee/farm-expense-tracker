import { DataTableSortedHeader } from '@/shared/components/DataTableSortedHeader';
import { Badge } from '@/shared/components/ui/badge';
import { PATH } from '@/shared/lib/path';
import { formatNumberToPeso } from '@/shared/lib/utils';
import { ColumnDef } from '@tanstack/react-table';
import { format, intervalToDuration, startOfToday } from 'date-fns';
import { Calendar, CircleCheck, Loader, PiggyBank } from 'lucide-react';
import { Link } from 'react-router';
import { CycleTable } from '../service/api';
import { CycleRowActions } from './CycleRowActions';

export const cycleColumns: ColumnDef<CycleTable>[] = [
  {
    accessorKey: 'cycleName',
    header: ({ column, table }) => (
      <DataTableSortedHeader column={column} table={table} headerTitle='Cycle' />
    ),
    cell: ({ row }) => {
      const cycleId = row.original.id;
      return (
        <Link className='group ' to={PATH.toCycleExpense(cycleId)}>
          <p className='flex items-center group-hover:underline group-hover:text-red'>
            <PiggyBank className='text-accent-foreground size-8 px-1.5' />
            <span className='text-white group-hover:text-accent-foreground'>
              {row.original.cycleName}
            </span>
          </p>
        </Link>
      );
    },
    sortingFn: 'alphanumeric'
  },
  {
    accessorKey: 'numberOfHeads',
    header: '# of Heads',
    cell: ({ row }) => {
      const numberOfHeads = row.original.numberOfHeads;
      return <p>{numberOfHeads < 2 ? `${numberOfHeads} Head` : `${numberOfHeads} Heads`}</p>;
    }
  },
  {
    accessorKey: 'initialCapital',
    header: 'Starting Capital',
    cell: ({ row }) => {
      const capital = formatNumberToPeso(Number(row.original.initialCapital));

      return <p>{`₱ ${capital}`}</p>;
    }
  },
  {
    accessorKey: 'isHarvested',
    header: ({ column, table }) => (
      <DataTableSortedHeader column={column} table={table} headerTitle='Status' />
    ),
    cell: ({ row }) => {
      return (
        <Badge variant='outline' className='text-muted-foreground px-1.5'>
          {row.original.isHarvested ? (
            <CircleCheck className='text-accent-foreground size-4!' />
          ) : (
            <Loader className='size-4!' />
          )}
          {row.original.isHarvested ? 'Completed' : 'Ongoing'}
        </Badge>
      );
    },
    sortingFn: 'basic'
  },
  {
    accessorKey: 'datePurchased',
    header: ({ column, table }) => (
      <DataTableSortedHeader column={column} table={table} headerTitle='Date Purchased' />
    ),
    cell: ({ row }) => {
      const purchasedDate = row.original.datePurchased;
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
    id: 'totalDays',
    header: 'Days (From Purchased)',
    cell: ({ row }) => {
      const purchasedDate = row.original.datePurchased;
      const today = startOfToday();

      const { months, days } = intervalToDuration({
        start: purchasedDate,
        end: today
      });

      return !row.original.isHarvested ? (
        <p>
          {months ? `${months} ${months > 1 ? 'months' : 'month'}` : null} and{' '}
          {days ? `${days} ${days > 1 ? 'days' : 'day'}` : null}
        </p>
      ) : null;
    }
  },

  {
    id: 'actions',
    cell: ({ row }) => <CycleRowActions row={row} />
  }
];
