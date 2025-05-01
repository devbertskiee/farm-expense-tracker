import { createFormHook, createFormHookContexts } from '@tanstack/react-form';
import { SubmitButton, SubscribeError, TextFieldInput } from '../components';

export const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts();

export const { useAppForm, withForm } = createFormHook({
  fieldComponents: {
    TextFieldInput
  },
  formComponents: { SubmitButton, SubscribeError },
  fieldContext,
  formContext
});
