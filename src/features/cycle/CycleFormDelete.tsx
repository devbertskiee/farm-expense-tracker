import { Button, Form } from '@/shared/components/ui';
import { AlertDialogCancel, AlertDialogFooter } from '@/shared/components/ui/alert-dialog';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dispatch, FC, SetStateAction } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';
import { CycleResponse } from './service/api';
import { useDeleteCycleMutation } from './service/mutation';

type CycleFormDeleteProps = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  cycle: CycleResponse;
};

const CycleFormDeleteSchema = z.object({
  cycleId: z.string()
});

export const CycleFormDelete: FC<CycleFormDeleteProps> = ({ setIsOpen, cycle }) => {
  const deleteCycleMutation = useDeleteCycleMutation();

  const deleteFormCycle = useForm<z.infer<typeof CycleFormDeleteSchema>>({
    resolver: zodResolver(CycleFormDeleteSchema),
    defaultValues: {
      cycleId: cycle.id
    },
    mode: 'onSubmit'
  });

  const {
    formState: { isSubmitting }
  } = deleteFormCycle;

  const onDeleteCycleSubmit: SubmitHandler<z.infer<typeof CycleFormDeleteSchema>> = async (
    data
  ) => {
    deleteCycleMutation.mutate(data.cycleId, {
      onSuccess: () => {
        setIsOpen(false);
        deleteFormCycle.reset();
      },
      onError: () => setIsOpen(true)
    });
  };

  return (
    <Form {...deleteFormCycle}>
      <form onSubmit={deleteFormCycle.handleSubmit(onDeleteCycleSubmit)}>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => setIsOpen(false)}>Cancel</AlertDialogCancel>
          <Button
            className='bg-red-500 hover:bg-red-500/90 text-white  transition-all'
            disabled={isSubmitting}
            type='submit'
          >
            Proceed
          </Button>
        </AlertDialogFooter>
      </form>
    </Form>
  );
};
