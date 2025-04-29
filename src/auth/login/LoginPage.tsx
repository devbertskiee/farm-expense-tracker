import { LoginForm } from '@/auth/login';
import { useStore } from '@/store';

import { ChangeEvent, FormEvent, useState } from 'react';
import { useNavigate } from 'react-router';

export const LoginPage = () => {
  const [values, setValues] = useState<{ email: string; password: string }>({
    email: '',
    password: ''
  });
  const authenticate = useStore.use.authenticate();
  const authLoading = useStore.use.authLoading();
  const error = useStore.use.error();

  const { email, password } = values;
  const navigate = useNavigate();

  const onEmailChange = (e: ChangeEvent<HTMLInputElement>) =>
    setValues((prev) => ({ ...prev, email: e.target.value }));

  const onPasswordChange = (e: ChangeEvent<HTMLInputElement>) =>
    setValues((prev) => ({ ...prev, password: e.target.value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    authenticate(email, password, navigate);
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
