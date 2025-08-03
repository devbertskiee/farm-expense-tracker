import { CycleTable } from '@/features/cycle/service/api';
import { filterDataBy, formatNumberToPeso, getTotalSumOf } from '@/shared/lib/utils';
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
    const filteredCycleOngoing = filterDataBy(cycles, 'isHarvested', false);
    const totalInitialCapital = getTotalSumOf(filteredCycleOngoing, 'initialCapital');

    console.log(filteredCycleOngoing);

    const totalNumberOfHeads = `${getTotalSumOf(cycles, 'numberOfHeads')}`;

    set({
      totalCycles: `${cycles.length}`,
      totalInitialCapital:
        totalInitialCapital > 0
          ? `₱ ${formatNumberToPeso(totalInitialCapital)}`
          : 'No Active Cycle',
      totalNumberOfHeads
    });
  }
});
