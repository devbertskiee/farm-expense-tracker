import { ExpenseTable } from '@/features/expense/service/api';
import { HarvestTable } from '@/features/harvest/service/api';
import { filterDataBy, formatNumberToPeso, getTotalSumOf } from '@/shared/lib/utils';
import { StateCreator } from 'zustand';

export interface ExpenseSlice {
  overAllExpense: string;
  totalInvested: string;
  totalNumberOfFeeds: string;
  totalAmountOFeeds: string;
  totalAmountOfMedicines: string;
  totalAmountOfOtherExpenses: string;
  netIncome: string;
  isCycleHarvested: boolean;
  totalHarvestAmount: string;
  setExpense: (expense: ExpenseTable[], harvest: HarvestTable[]) => void;
}

export const createExpenseSlice: StateCreator<ExpenseSlice, [], [], ExpenseSlice> = (set) => ({
  overAllExpense: '',
  totalInvested: '',
  totalAmountOFeeds: '',
  totalNumberOfFeeds: '',
  totalAmountOfMedicines: '',
  totalAmountOfOtherExpenses: '',
  isCycleHarvested: false,
  netIncome: '',
  totalHarvestAmount: '',
  setExpense: (expense: ExpenseTable[], harvest: HarvestTable[]) => {
    const filteredFeeds = filterDataBy(expense, 'expenseType', 'feeds');
    const filteredMedicine = filterDataBy(expense, 'expenseType', 'medicine');
    const filteredOtherExpense = filterDataBy(expense, 'expenseType', 'other');
    const overAllExpense = getTotalSumOf(expense, 'totalAmount');
    const totalInvested =
      expense.length > 0 ? expense[0].cycleStatus.initialCapital + overAllExpense : 0;
    const totalAmountOFeeds = `₱ ${formatNumberToPeso(getTotalSumOf(filteredFeeds, 'totalAmount'))}`;
    const totalNumberOfFeeds = `${getTotalSumOf(filteredFeeds, 'quantity')}`;
    const totalAmountOfMedicines = `₱ ${formatNumberToPeso(getTotalSumOf(filteredMedicine, 'totalAmount'))}`;
    const totalAmountOfOtherExpenses = `₱ ${formatNumberToPeso(getTotalSumOf(filteredOtherExpense, 'totalAmount'))}`;
    const netIncome =
      harvest.length > 0 ? `₱ ${formatNumberToPeso(harvest[0].totalAmount - totalInvested)}` : '';
    const totalHarvestAmount =
      harvest.length > 0 ? `₱ ${formatNumberToPeso(harvest[0].totalAmount)}` : '';

    set({
      overAllExpense: `₱ ${formatNumberToPeso(overAllExpense)}`,
      totalInvested: `₱ ${formatNumberToPeso(totalInvested)}`,
      totalNumberOfFeeds,
      totalAmountOFeeds,
      totalAmountOfMedicines,
      totalAmountOfOtherExpenses,
      totalHarvestAmount,
      isCycleHarvested: expense.length > 0 && expense[0].cycleStatus.isHarvested,
      netIncome
    });
  }
});
