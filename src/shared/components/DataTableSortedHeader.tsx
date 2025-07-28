import { Column, Table } from '@tanstack/react-table';
import { ArrowUpDown } from 'lucide-react';
import { HTMLAttributes } from 'react';
import { cn } from '../lib/utils';
import { Button } from './ui';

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
  const sortingState = table.getState().sorting;
  const isCurrentSorted = sortingState.some((s) => s.id === column.id);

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
