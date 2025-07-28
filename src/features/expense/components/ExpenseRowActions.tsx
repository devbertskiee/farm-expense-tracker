import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/shared/components/ui';
import { Row } from '@tanstack/react-table';
import { MoreVertical, PenBoxIcon, Trash2Icon } from 'lucide-react';

import { ConfirmationDialog } from '@/shared/components/ConfirmationDialog';
import { ModalDialog } from '@/shared/components/ModalDialog';
import { useBoolean } from 'usehooks-ts';
import { ExpenseTable } from '../service/api';
import ExpenseFormContainer from './ExpenseFormContainer';
import ExpenseFormDelete from './ExpenseFormDelete';

interface ExpenseRowActionsProps<TData> {
  row: Row<TData>;
}

export const ExpenseRowActions = <TData,>({ row }: ExpenseRowActionsProps<TData>) => {
  const expense = row.original as ExpenseTable;
  const { value: openEditModal, setValue: setOpenEditModal } = useBoolean(false);
  const { value: openDeleteConfirmation, setValue: setOpenDeleteConfirmation } = useBoolean(false);

  return (
    <>
      <ModalDialog open={openEditModal} setOpen={setOpenEditModal} headerTitle='Edit Expense'>
        <ExpenseFormContainer expense={expense} open={openEditModal} setOpen={setOpenEditModal} />
      </ModalDialog>
      <ConfirmationDialog
        open={openDeleteConfirmation}
        setOpen={setOpenDeleteConfirmation}
        headerTitle='Delete this Expense?'
        description='This action cannot be reverted. Proceed?'
      >
        <ExpenseFormDelete
          isOpen={openDeleteConfirmation}
          setIsOpen={setOpenDeleteConfirmation}
          expense={expense}
        />
      </ConfirmationDialog>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant='ghost' className='flex h-8 w-8 p-0 data-[state=open]:bg-muted'>
            <MoreVertical className='text-accent-foreground' />
            <span className='sr-only'>Open Menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end' className='w-[160px]'>
          <DropdownMenuItem className='h-8 p-0'>
            <Button
              onClick={() => setOpenEditModal(true)}
              variant='ghost'
              className='flex items-center  justify-start w-full'
            >
              <PenBoxIcon className='text-accent-foreground' />
              Edit
            </Button>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className='h-8 p-0'>
            <Button
              onClick={() => setOpenDeleteConfirmation(true)}
              variant='ghost'
              className='flex items-center justify-start w-full'
            >
              <Trash2Icon className='text-red-500' />
              Delete
            </Button>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
