import { ComponentPropsWithoutRef, FC } from 'react';
import { useFormContext } from '../hooks';
import { Button } from './ui';
import { cn } from '../lib';

interface ISubmitButton {
  label: string;
}

export const SubmitButton: FC<ISubmitButton & ComponentPropsWithoutRef<'button'>> = ({
  label,
  className,
  ...props
}) => {
  const form = useFormContext();
  return (
    <form.Subscribe
      selector={({ canSubmit, isSubmitting }) => [canSubmit, isSubmitting]}
      children={([canSubmit, isSubmitting]) => {
        return (
          <Button
            type='submit'
            className={cn('w-full', className)}
            disabled={!canSubmit || isSubmitting}
            {...props}
          >
            {label}
          </Button>
        );
      }}
    />
  );
};
