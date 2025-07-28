import { Button, Form } from '@/shared/components/ui';
import { AlertDialogCancel, AlertDialogFooter } from '@/shared/components/ui/alert-dialog';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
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

const cycleFormDeleteSchema = z.object({
  cycleId: z.string()
});

type CycleFormDeleteSchema = z.infer<typeof cycleFormDeleteSchema>;

export const CycleFormDelete: FC<CycleFormDeleteProps> = ({ setIsOpen, cycle }) => {
  const deleteCycleMutation = useDeleteCycleMutation();

  const deleteFormCycle = useForm<CycleFormDeleteSchema>({
    resolver: zodResolver(cycleFormDeleteSchema),
    defaultValues: {
      cycleId: cycle.id
    },
    mode: 'onSubmit'
  });

  const {
    formState: { isSubmitting }
  } = deleteFormCycle;

  const onDeleteCycleSubmit: SubmitHandler<CycleFormDeleteSchema> = async (data) => {
    await deleteCycleMutation.mutateAsync(data.cycleId, {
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
            {isSubmitting && <Loader2 className='animate-spin' />}
            Proceed
          </Button>
        </AlertDialogFooter>
      </form>
    </Form>
  );
};
