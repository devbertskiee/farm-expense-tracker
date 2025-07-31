import { AlertDialogCancel, AlertDialogFooter } from '@/shared/components/ui/alert-dialog';
import { Button } from '@/shared/components/ui/button';
import { Form } from '@/shared/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { Dispatch, FC, SetStateAction } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';
import { useDeleteHarvestMutation } from '../service/mutation';

type HarvestFormDeleteProps = {
  harvestId: string;
  cycleId: string;
  open: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
};

const harvestFormDeleteSchema = z.object({
  harvestId: z.string(),
  cycleId: z.string()
});

type HarvestFormDeleteSchema = z.infer<typeof harvestFormDeleteSchema>;

const HarvestFormDelete: FC<HarvestFormDeleteProps> = ({ harvestId, setIsOpen, cycleId }) => {
  const deteleHarvestMutation = useDeleteHarvestMutation();
  const deleteHarvestForm = useForm<HarvestFormDeleteSchema>({
    defaultValues: {
      harvestId,
      cycleId
    },
    mode: 'onSubmit',
    resolver: zodResolver(harvestFormDeleteSchema)
  });

  const onSubmit: SubmitHandler<HarvestFormDeleteSchema> = async (values) => {
    await deteleHarvestMutation.mutateAsync(
      { ...values },
      {
        onSuccess: () => {
          setIsOpen(false);
          deleteHarvestForm.reset();
        }
      }
    );
  };

  const {
    formState: { isSubmitting }
  } = deleteHarvestForm;
  return (
    <Form {...deleteHarvestForm}>
      <form onSubmit={deleteHarvestForm.handleSubmit(onSubmit)}>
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

export default HarvestFormDelete;
