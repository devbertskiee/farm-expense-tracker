import { useAppStore } from '@/store/useStore';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dispatch, FC, SetStateAction } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { defaultValues, expenseFormSchema, ExpenseFormSchema } from '../expenseFormSchema';
import { ExpenseTable } from '../service/api';
import { useAddNewExpenseMutation } from '../service/mutation';
import ExpenseForm from './ExpenseForm';

type ExpenseFormContainerProps = {
  expense?: ExpenseTable;
  cycleId: string;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
};

const ExpenseFormContainer: FC<ExpenseFormContainerProps> = ({ setOpen, cycleId }) => {
  const currentUser = useAppStore.use.currentUser();
  const addNewExpenseMutation = useAddNewExpenseMutation();

  const newExpenseForm = useForm<ExpenseFormSchema>({
    resolver: zodResolver(expenseFormSchema),
    mode: 'onSubmit',
    defaultValues: {
      ...defaultValues,
      ownerId: currentUser?.id,
      cycleId: cycleId
    }
  });

  const handleFormCloseReset = () => {
    setOpen(false);
    newExpenseForm.reset();
  };

  const handleOnSubmit: SubmitHandler<ExpenseFormSchema> = (values) => {
    //add editing mode here soon
    addNewExpenseMutation.mutate(values, {
      onSuccess: handleFormCloseReset,
      onError: () => setOpen(true)
    });
  };

  return <ExpenseForm form={newExpenseForm} onSubmit={handleOnSubmit} />;
};

export default ExpenseFormContainer;
