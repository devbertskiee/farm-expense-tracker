import { useAppStore } from '@/store/useStore';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dispatch, FC, SetStateAction } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { defaultValues, expenseFormSchema, ExpenseFormSchema } from '../expenseFormSchema';
import { ExpenseTable } from '../service/api';
import { useAddNewExpenseMutation, useUpdateExpenseMutation } from '../service/mutation';
import ExpenseForm from './ExpenseForm';

type ExpenseFormContainerProps = {
  expense?: ExpenseTable;
  cycleId?: string;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
};

const ExpenseFormContainer: FC<ExpenseFormContainerProps> = ({ setOpen, cycleId, expense }) => {
  const isEditing = !!expense;
  const currentUser = useAppStore.use.currentUser();
  const addNewExpenseMutation = useAddNewExpenseMutation();
  const updateExpenseMutation = useUpdateExpenseMutation();

  const newExpenseForm = useForm<ExpenseFormSchema>({
    resolver: zodResolver(expenseFormSchema),
    mode: 'onSubmit',
    defaultValues: isEditing
      ? {
          expenseName: expense.expenseName,
          quantity: expense.quantity,
          totalAmount: expense.totalAmount,
          expenseType: expense.expenseType,
          description: expense.description,
          datePurchased: new Date(expense.datePurchased),
          ownerId: expense.ownerId,
          cycleId: expense.cycleId,
          remarks: expense.remarks
        }
      : {
          ...defaultValues,
          ownerId: currentUser?.id,
          cycleId: cycleId
        }
  });

  const handleFormCloseReset = () => {
    setOpen(false);
    newExpenseForm.reset();
  };

  const handleOnSubmit: SubmitHandler<ExpenseFormSchema> = async (values) => {
    if (isEditing) {
      await updateExpenseMutation.mutateAsync(
        {
          ...values,
          id: expense.id
        },
        {
          onSuccess: handleFormCloseReset,
          onError: () => setOpen(true)
        }
      );
    } else {
      await addNewExpenseMutation.mutateAsync(values, {
        onSuccess: handleFormCloseReset,
        onError: () => setOpen(true)
      });
    }
  };

  return <ExpenseForm form={newExpenseForm} onSubmit={handleOnSubmit} isEditing={isEditing} />;
};

export default ExpenseFormContainer;
