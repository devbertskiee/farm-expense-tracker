import { CycleTable } from '@/features/cycle/service/api';
import { formatNumberToPeso, getTotalSumOf } from '@/shared/lib/utils';
import { StateCreator } from 'zustand';

export interface CycleSlice {
  totalCycles: string;
  totalInitialCapital: string;
  totalNumberOfHeads: string;
  setCycles: (cycles: CycleTable[]) => void;
}

export const createCycleSlice: StateCreator<CycleSlice, [], [], CycleSlice> = (set) => ({
  totalCycles: '',
  totalInitialCapital: '',
  totalNumberOfHeads: '',
  setCycles: (cycles: CycleTable[]) => {
    const totalInitialCapital = `₱ ${formatNumberToPeso(getTotalSumOf(cycles, 'initialCapital'))}`;

    const totalNumberOfHeads = `${getTotalSumOf(cycles, 'numberOfHeads')}`;

    set({
      totalCycles: `${cycles.length}`,
      totalInitialCapital,
      totalNumberOfHeads
    });
  }
});
