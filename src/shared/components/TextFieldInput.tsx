import { ChangeEvent, ComponentPropsWithoutRef, FC } from 'react';
import { useFieldContext } from '../hooks';
import { Label } from '@radix-ui/react-label';
import { Input } from './ui';
import { FieldInfo } from './FieldInfo';
import { useStore } from '@tanstack/react-form';

interface TextFieldProps {
  labelName: string;
}

type TextFieldInputProps = TextFieldProps & ComponentPropsWithoutRef<'input'>;

export const TextFieldInput: FC<TextFieldInputProps> = ({ labelName, className, ...props }) => {
  const field = useFieldContext<string>();
  const { isSubmitting } = field.form.state;

  // const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
  //   let currentValue: string | number;
  //   switch(e.target) {
  //     case ""
  //   }
  // }

  return (
    <>
      <Label htmlFor={field.name}>{labelName}</Label>
      <Input
        className={className}
        id={field.name}
        name={field.name}
        value={field.state.value}
        onChange={(e) => field.handleChange(e.target.value)}
        autoComplete='off'
        disabled={isSubmitting}
        {...props}
      />
      <FieldInfo fieldApi={field} />
    </>
  );
};
