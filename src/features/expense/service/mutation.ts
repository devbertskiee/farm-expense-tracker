import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ExpenseFormSchema } from '../expenseFormSchema';
import { addNewExpense, deleteExpense, ExpenseTable, updateExpense } from './api';
import { expenseQueryOptions } from './queries';

const useAddNewExpenseMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ExpenseFormSchema) => addNewExpense(data),
    meta: {
      successMessage: 'Mew Expense added successfully!'
    },
    onMutate: async (newExpense) => {
      const queryKey = expenseQueryOptions(newExpense.cycleId).queryKey;

      await queryClient.cancelQueries({ queryKey });

      const previousData = queryClient.getQueryData(queryKey);

      queryClient.setQueryData(queryKey, (oldData) => {
        return oldData
          ? [
              ...oldData,
              {
                ...newExpense,
                id: '', // temporary fill
                cycleStatus: { isHarvested: false, initialCapital: 0 },
                created_at: '', // temporary fill
                datePurchased: newExpense.datePurchased.toLocaleDateString()
              }
            ]
          : oldData;
      });

      return { previousData };
    },
    onError: (_, data, ctx) => {
      queryClient.setQueryData(expenseQueryOptions(data.cycleId).queryKey, ctx?.previousData);
    },
    onSettled: async (_, __, data) => {
      return await queryClient.invalidateQueries({
        queryKey: expenseQueryOptions(data.cycleId).queryKey
      });
    }
  });
};

const useUpdateExpenseMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (expense: ExpenseFormSchema & { id: string }) => updateExpense(expense),
    meta: {
      successMessage: 'Expense updated successfully!'
    },
    onMutate: async (updatedExpense) => {
      const queryKey = expenseQueryOptions(updatedExpense.cycleId).queryKey;
      await queryClient.cancelQueries({ queryKey });
      const previousData = queryClient.getQueryData<ExpenseTable[]>(queryKey);

      if (previousData) {
        queryClient.setQueryData(queryKey, (oldData) => {
          return oldData?.map((expense) => {
            if (expense.id === updatedExpense.id) {
              return {
                ...expense,
                id: '',
                created_at: ''
              };
            }

            return expense;
          });
        });
      }

      return { previousData, updatedExpense };
    },
    onError: (_, __, ctx) => {
      if (ctx) {
        queryClient.setQueryData(
          expenseQueryOptions(ctx.updatedExpense.cycleId).queryKey,
          ctx.previousData
        );
      }
    },
    onSettled: async (_, __, data) => {
      return await queryClient.invalidateQueries({
        queryKey: expenseQueryOptions(data.cycleId).queryKey
      });
    }
  });
};

const useDeleteExpenseMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (expenseId: string) => deleteExpense(expenseId),
    meta: {
      successMessage: 'Expense Deleted!'
    },
    onSuccess: (data) =>
      queryClient.invalidateQueries({ queryKey: expenseQueryOptions(data[0].cycleId).queryKey })
  });
};

export { useAddNewExpenseMutation, useDeleteExpenseMutation, useUpdateExpenseMutation };
