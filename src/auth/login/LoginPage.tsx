/* eslint-disable @typescript-eslint/no-explicit-any */
import { FormEvent } from 'react';
import { useStore } from '@/store';
import { useAppForm } from '@/shared/hooks';
import { LoginForm } from './components/LoginForm';
import { sleep } from '@/shared/lib';

export interface FormData {
  email: string;
  password: string;
}

const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;
const defaultFormValues: FormData = { email: adminEmail ?? '', password: '' };

export const LoginPage = () => {
  const authenticate = useStore.use.authenticate();

  const loginForm = useAppForm({
    defaultValues: defaultFormValues,
    validators: {
      onSubmit: ({ value }) => {
        if (!value.password.trim()) {
          return {
            form: 'Field error',
            fields: {
              password: 'Password is required'
            }
          };
        }
        return null;
      }
    },
    onSubmit: async ({ value }) => {
      await sleep(1000);
      authenticate(value.email, value.password);
    }
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    loginForm.handleSubmit();
  };

  return <LoginForm form={loginForm as any} onSubmit={handleSubmit} adminEmail={adminEmail} />;
};
