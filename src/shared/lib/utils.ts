import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const sleep = async (time: number = 500) => {
  return new Promise((resolve) => setTimeout(resolve, time));
};

export const makeUppercaseLetter = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);
