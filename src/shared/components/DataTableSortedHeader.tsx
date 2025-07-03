import { Column, Table } from '@tanstack/react-table';
import { HTMLAttributes } from 'react';
import { Button } from './ui';
import { ArrowUpDown } from 'lucide-react';
import { cn } from '../lib/utils';

interface DataTableSortedHeaderProps<TData, TValue> extends HTMLAttributes<HTMLButtonElement> {
  column: Column<TData, TValue>;
  table: Table<TData>;
  headerTitle: string;
}

export const DataTableSortedHeader = <TData, TValue>({
  headerTitle,
  column,
  table,
  className
}: DataTableSortedHeaderProps<TData, TValue>) => {
  const isCurrentSorted = column.id === table.getState().sorting[0].id;

  if (table.getRowCount() < 2) {
    return <p>{headerTitle}</p>;
  }

  return (
    <Button
      variant='ghost'
      className={cn(className, 'group hover:bg-transparent! hover:text-inherit')}
      onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
    >
      {headerTitle}
      <ArrowUpDown
        className={cn(
          isCurrentSorted ? 'text-accent-foreground' : null,
          'ml-2 size-4 group-hover:text-accent-foreground transition-all'
        )}
      />
    </Button>
  );
};
