import { Button, Form } from '@/shared/components/ui';
import { AlertDialogCancel, AlertDialogFooter } from '@/shared/components/ui/alert-dialog';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { Dispatch, FC, SetStateAction } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';
import { ExpenseTable } from '../service/api';
import { useDeleteExpenseMutation } from '../service/mutation';

type ExpenseFormDeleteProps = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  expense: ExpenseTable;
};

const expenseFormDeleteSchema = z.object({
  expenseId: z.string()
});

type ExpenseFormDeleteSchema = z.infer<typeof expenseFormDeleteSchema>;

const ExpenseFormDelete: FC<ExpenseFormDeleteProps> = ({ setIsOpen, expense }) => {
  const deleteExpenseMutation = useDeleteExpenseMutation();

  const deleteExpenseForm = useForm<ExpenseFormDeleteSchema>({
    resolver: zodResolver(expenseFormDeleteSchema),
    defaultValues: {
      expenseId: expense.id
    },
    mode: 'onSubmit'
  });

  const {
    formState: { isSubmitting }
  } = deleteExpenseForm;

  const handleDeleteExpenseSubmit: SubmitHandler<ExpenseFormDeleteSchema> = async (values) => {
    await deleteExpenseMutation.mutateAsync(values.expenseId, {
      onSuccess: () => {
        setIsOpen(false);
        deleteExpenseForm.reset();
      }
    });
  };

  return (
    <Form {...deleteExpenseForm}>
      <form onSubmit={deleteExpenseForm.handleSubmit(handleDeleteExpenseSubmit)}>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isSubmitting} onClick={() => setIsOpen(false)}>
            Cancel
          </AlertDialogCancel>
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

export default ExpenseFormDelete;
