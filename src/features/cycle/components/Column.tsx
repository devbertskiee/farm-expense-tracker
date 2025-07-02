import { CycleResponse } from '@/features/cycle/service/api';
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { RowActions } from './RowActions';
import { Badge } from '@/shared/components/ui/badge';
import { Calendar, CircleCheck, Loader, PiggyBank } from 'lucide-react';

export const columns: ColumnDef<CycleResponse>[] = [
  {
    accessorKey: 'cycle_name',
    header: 'Cycle',
    cell: ({ row }) => {
      return (
        <p className='flex items-center'>
          <PiggyBank className='text-accent-foreground size-8 px-1.5' />
          <span className='text-white'>{row.original.cycle_name}</span>
        </p>
      );
    }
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
    }
  },
  {
    accessorKey: 'purchased_date',
    header: 'Date Purchased',
    cell: ({ row }) => {
      const purchasedDate = row.original.purchased_date!;
      return (
        <p className='flex items-center gap-1'>
          <Calendar className='size-4 text-accent-foreground' />
          {format(purchasedDate, 'PPP')}
        </p>
      );
    }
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
    cell: ({ row }) => <RowActions row={row} />
  }
];
