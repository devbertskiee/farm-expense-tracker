import { DataTableSortedHeader } from '@/shared/components/DataTableSortedHeader';
import { Badge } from '@/shared/components/ui/badge';
import { formatNumberToPeso } from '@/shared/lib/utils';
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { Calendar, PiggyBank, Star, Syringe, Wheat } from 'lucide-react';
import { ReactNode } from 'react';
import { ExpenseTable } from '../service/api';
import { ExpenseRowActions } from './ExpenseRowActions';

export const expenseColumn: ColumnDef<ExpenseTable>[] = [
  {
    accessorKey: 'expenseName',
    header: ({ column, table }) => (
      <DataTableSortedHeader column={column} table={table} headerTitle='Expense Name' />
    ),
    cell: ({ row }) => {
      return (
        <p className='flex items-center '>
          <PiggyBank className='text-accent-foreground size-8 px-1.5' />
          <span className='text-white d'>{row.original.expenseName}</span>
        </p>
      );
    },
    sortingFn: 'alphanumeric'
  },
  {
    accessorKey: 'description',
    header: 'Description',
    cell: ({ row }) => <p>{row.original.description}</p>
  },
  {
    accessorKey: 'quantity',
    header: 'Quantity',
    cell: ({ row }) => <p>{row.original.quantity > 0 ? row.original.quantity : '-'}</p>
  },
  {
    accessorKey: 'totalAmount',
    header: 'Total Amount',
    cell: ({ row }) => {
      const totalAmount = formatNumberToPeso(row.original.totalAmount);
      return <p>₱ {totalAmount}</p>;
    }
  },
  {
    accessorKey: 'expenseType',
    header: ({ column, table }) => (
      <DataTableSortedHeader column={column} table={table} headerTitle='Type' />
    ),
    cell: ({ row }) => {
      const expenseType = row.original.expenseType;

      let badgeLogo: ReactNode;
      let label;
      const className = 'text-accent-foreground size-4!';

      if (expenseType === 'feeds') {
        badgeLogo = <Wheat className={className} />;
        label = 'Feeds';
      } else if (expenseType === 'medicine') {
        badgeLogo = <Syringe className={className} />;
        label = 'Medicine';
      } else {
        badgeLogo = <Star className={className} />;
        label = 'Other';
      }

      return (
        <Badge variant='outline' className='text-muted-foreground px-1.5'>
          {badgeLogo}
          {label}
        </Badge>
      );
    }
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
    accessorKey: 'remarks',
    header: 'Remarks',
    cell: ({ row }) => <p>{row.original.remarks}</p>
  },
  {
    id: 'actions',
    cell: ({ row }) => !row.original.cycleStatus.isHarvested && <ExpenseRowActions row={row} />
  }
];
