import { LoginForm } from '@/auth/login';
import { useAuth } from '@/shared/context';
import { ChangeEvent, FormEvent, useState } from 'react';

export const LoginPage = () => {
  const [values, setValues] = useState<{ email: string; password: string }>({
    email: '',
    password: ''
  });
  const { authLoading, authenticate, error } = useAuth();
  const { email, password } = values;

  const onEmailChange = (e: ChangeEvent<HTMLInputElement>) =>
    setValues((prev) => ({ ...prev, email: e.target.value }));

  const onPasswordChange = (e: ChangeEvent<HTMLInputElement>) =>
    setValues((prev) => ({ ...prev, password: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    authenticate(email, password);
  };

  const formProps = {
    authLoading,
    email,
    password,
    error,
    onEmailChange,
    onPasswordChange,
    onSubmit
  };

  return <LoginForm {...formProps} />;
};
