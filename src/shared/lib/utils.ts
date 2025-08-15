import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const sleep = async (time: number = 500) => {
  return new Promise((resolve) => setTimeout(resolve, time));
};

export const makeUppercaseLetter = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

export const formatNumberToPeso = (value: number) => {
  const formatter = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 2
  });
  const formatted = formatter.format(Number(value));

  return formatted;
};

export const getTotalSumOf = <T extends object, K extends keyof T>(data: T[], key: K): number => {
  return data.reduce((sum, currentItem) => {
    const value = currentItem[key];

    if (typeof value === 'number') {
      return sum + value;
    }

    return sum;
  }, 0);
};

export function formatDate(input: string | number) {
  const date = new Date(input);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

export const filterDataBy = <T extends object, K extends keyof T>(
  data: T[],
  key: K,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  val: any
): T[] => {
  if (typeof val === 'string' || typeof val === 'number' || typeof val == 'boolean') {
    return data.filter((currentVal) => currentVal[key] === val);
  }

  return [];
};
