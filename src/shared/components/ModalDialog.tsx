import { ComponentPropsWithoutRef, Dispatch, FC, ReactNode, SetStateAction } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/shared/components/ui';
import { cn } from '@/shared/lib/utils';

type ModalDialogProps = ComponentPropsWithoutRef<'div'> & {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  headerTitle: string;
  children: ReactNode;
};

export const ModalDialog: FC<ModalDialogProps> = ({
  open,
  setOpen,
  headerTitle,
  className,
  children,
  ...props
}) => {
  return (
    <Dialog open={open} onOpenChange={setOpen} modal={open}>
      <DialogContent
        onEscapeKeyDown={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
        className={cn('sm:top-[20%] top-[30%]', className)}
        {...props}
      >
        <DialogHeader>
          <DialogTitle>{headerTitle}</DialogTitle>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
};
