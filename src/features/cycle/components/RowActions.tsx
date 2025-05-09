import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/shared/components/ui';
import { Row } from '@tanstack/react-table';
import { MoreHorizontal } from 'lucide-react';
import { newCycleFormSchema } from '../newCycleFormSchema';
import { CycleResponse } from '@/shared/db/query/cycleQuery';

interface RowActionsProps<TData> {
  row: Row<TData>;
}

export const RowActions = <TData,>({ row }: RowActionsProps<TData>) => {
  const cycle = row.original as CycleResponse;
  const parseCycleData = newCycleFormSchema.parse({
    ...cycle,
    purchased_date: new Date(cycle.purchased_date)
  });
  console.log(parseCycleData);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' className='flex h-8 w-8 p-0 data-[state=open]:bg-muted'>
          <MoreHorizontal />
          <span className='sr-only'>Open Menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' className='w-[160px]'>
        <DropdownMenuItem>Edit</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
