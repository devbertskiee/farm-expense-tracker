/* eslint-disable @typescript-eslint/no-explicit-any */
import { FormEvent } from 'react';
import { useStore } from '@/store';
import { useNavigate } from 'react-router';
import { useAppForm } from '@/shared/hooks';
import { LoginForm } from './components/LoginForm';

export interface FormData {
  email: string;
  password: string;
}

const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;
const defaultFormValues: FormData = { email: adminEmail ?? '', password: '' };

export const LoginPage = () => {
  const authenticate = useStore.use.authenticate();
  const navigate = useNavigate();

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
    onSubmit: ({ value }) => authenticate(value.email, value.password, navigate)
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    loginForm.handleSubmit();
  };

  return <LoginForm form={loginForm as any} onSubmit={handleSubmit} adminEmail={adminEmail} />;
};
