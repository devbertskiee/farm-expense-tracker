import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ExpenseFormSchema } from '../expenseFormSchema';
import { addNewExpense } from './api';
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
      console.log(queryKey);

      await queryClient.cancelQueries({ queryKey });

      const previousData = queryClient.getQueryData(queryKey);

      queryClient.setQueryData(queryKey, (oldData) => {
        return oldData
          ? [
              ...oldData,
              {
                ...newExpense,
                id: '', // temporary fill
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
      const key = expenseQueryOptions(data.cycleId).queryKey;
      console.log(key);
      return await queryClient.invalidateQueries({
        queryKey: expenseQueryOptions(data.cycleId).queryKey
      });
    }
  });
};

export { useAddNewExpenseMutation };
