import { ComponentPropsWithoutRef, Dispatch, FC, ReactNode, SetStateAction } from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle
} from './ui/alert-dialog';
import { cn } from '../lib/utils';

type ConfirmationDialogProps = {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  headerTitle: string;
  description?: string;
  children: ReactNode;
};

export const ConfirmationDialog: FC<ConfirmationDialogProps> = ({
  open,
  setOpen,
  headerTitle,
  children,
  description: description
}) => {
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent
        onEscapeKeyDown={(e) => e.preventDefault()}
        className={cn('sm:top-[20%] top-[30%]')}
      >
        <AlertDialogHeader>
          <AlertDialogTitle>{headerTitle}</AlertDialogTitle>
          {description && <AlertDialogDescription>{description}</AlertDialogDescription>}
        </AlertDialogHeader>
        {children}
      </AlertDialogContent>
    </AlertDialog>
  );
};
