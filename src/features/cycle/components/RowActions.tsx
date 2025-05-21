import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/shared/components/ui';
import { Row } from '@tanstack/react-table';
import { MoreVertical, PenBoxIcon } from 'lucide-react';

import { CycleResponse } from '@/features/cycle/service/api';
import { CycleFormContainer } from '../CycleFormContainer';
import { ModalDialog } from '@/shared/components/ModalDialog';
import { useBoolean } from 'usehooks-ts';

interface RowActionsProps<TData> {
  row: Row<TData>;
}

export const RowActions = <TData,>({ row }: RowActionsProps<TData>) => {
  const cycle = row.original as CycleResponse;
  const { value: open, setValue: setOpen } = useBoolean(false);

  return (
    <>
      <ModalDialog open={open} setOpen={setOpen} headerTitle='Edit Cycle'>
        <CycleFormContainer open={open} setOpen={setOpen} cycle={cycle} />
      </ModalDialog>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant='ghost' className='flex h-8 w-8 p-0 data-[state=open]:bg-muted'>
            <MoreVertical />
            <span className='sr-only'>Open Menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end' className='w-[160px]'>
          <DropdownMenuItem>
            <Button
              onClick={() => setOpen(true)}
              variant='ghost'
              className='flex items-center justify-start w-full'
            >
              <PenBoxIcon />
              Edit
            </Button>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
