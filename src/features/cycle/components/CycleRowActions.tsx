import HarvestFormContainer from '@/features/harvest/components/HarvestFormContainer';
import HarvestFormDelete from '@/features/harvest/components/HarvestFormDelete';
import { ConfirmationDialog } from '@/shared/components/ConfirmationDialog';
import { ModalDialog } from '@/shared/components/ModalDialog';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/shared/components/ui';
import { Row } from '@tanstack/react-table';
import { MoreVertical, PenBoxIcon, Trash2Icon, Wheat, WheatOff } from 'lucide-react';
import { useBoolean } from 'usehooks-ts';
import { CycleFormContainer } from '../CycleFormContainer';
import { CycleFormDelete } from '../CycleFormDelete';
import { CycleTable } from '../service/api';

interface CycleRowActionsProps<TData> {
  row: Row<TData>;
}

export const CycleRowActions = <TData,>({ row }: CycleRowActionsProps<TData>) => {
  const cycle = row.original as CycleTable;
  const { value: openEditModal, setValue: setOpenEditModal } = useBoolean(false);
  const { value: openHarvestModal, setValue: setOpenHarvestModal } = useBoolean(false);
  const { value: openDeleteConfirmation, setValue: setOpenDeleteConfirmation } = useBoolean(false);
  const { value: openDeleteHarvestConfirmation, setValue: setOpenDeleteHarvestConfirmation } =
    useBoolean(false);

  return (
    <>
      <ModalDialog open={openEditModal} setOpen={setOpenEditModal} headerTitle='Edit Cycle'>
        <CycleFormContainer open={openEditModal} setOpen={setOpenEditModal} cycle={cycle} />
      </ModalDialog>

      <ModalDialog
        open={openHarvestModal}
        setOpen={setOpenHarvestModal}
        headerTitle='Time to Harvest'
      >
        <HarvestFormContainer cycle={cycle} open={openHarvestModal} setOpen={setOpenHarvestModal} />
      </ModalDialog>

      <ConfirmationDialog
        open={openDeleteConfirmation}
        setOpen={setOpenDeleteConfirmation}
        headerTitle='Delete this cycle?'
        description='This action cannot be reverted. Proceed?'
      >
        <CycleFormDelete
          isOpen={openDeleteConfirmation}
          setIsOpen={setOpenDeleteConfirmation}
          cycle={cycle}
        />
      </ConfirmationDialog>
      <ConfirmationDialog
        open={openDeleteHarvestConfirmation}
        setOpen={setOpenDeleteHarvestConfirmation}
        headerTitle='Delete harvest?'
        description='This action cannot be reverted. Proceed?'
      >
        <HarvestFormDelete
          harvestId={cycle.harvestId || ''}
          cycleId={cycle.id}
          open={openDeleteHarvestConfirmation}
          setIsOpen={setOpenDeleteHarvestConfirmation}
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
          {cycle.expense[0].totalExpenseCount > 0 && (
            <DropdownMenuItem className='h-8 p-0'>
              <Button
                onClick={() =>
                  cycle.isHarvested
                    ? setOpenDeleteHarvestConfirmation(true)
                    : setOpenHarvestModal(true)
                }
                variant='ghost'
                className='flex items-center justify-start w-full'
              >
                {cycle.isHarvested ? (
                  <WheatOff className='text-red-500' />
                ) : (
                  <Wheat className='text-accent-foreground' />
                )}
                {cycle.isHarvested ? 'UnHarvest' : 'Harvest'}
              </Button>
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
