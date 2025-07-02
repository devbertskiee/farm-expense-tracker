import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogFooter
} from '@/shared/components/ui/alert-dialog';
import { Dispatch, FC, SetStateAction } from 'react';
import { CycleResponse } from './service/api';
import { z } from 'zod';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useDeleteCycleMutation } from './service/mutation';
import { Form } from '@/shared/components/ui';

type CycleFormDeleteProps = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  cycle: CycleResponse;
};

const CycleFormDeleteSchema = z.object({
  cycleId: z.string()
});

export const CycleFormDelete: FC<CycleFormDeleteProps> = ({ isOpen, setIsOpen, cycle }) => {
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
        setIsOpen(!isOpen);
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
          <AlertDialogAction
            className='bg-red-500 text-white'
            disabled={isSubmitting}
            type='submit'
          >
            Proceed
          </AlertDialogAction>
        </AlertDialogFooter>
      </form>
    </Form>
  );
};
