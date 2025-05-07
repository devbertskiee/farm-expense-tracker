/* eslint-disable @typescript-eslint/no-explicit-any */
import { LoginForm } from './components/LoginForm';
import { SubmitHandler, useForm } from 'react-hook-form';
import { LoginFormSchema, defaultValues, loginFormSchema } from './loginFormSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useStore } from '@/store/useStore';
import { sleep } from '@/shared/lib/utils';

export interface FormData {
  email: string;
  password: string;
}

export const LoginPage = () => {
  const authenticate = useStore.use.authenticate();
  const loginForm = useForm<LoginFormSchema>({
    mode: 'onSubmit',
    defaultValues,
    resolver: zodResolver(loginFormSchema)
  });

  const onSubmit: SubmitHandler<LoginFormSchema> = async (value) => {
    await sleep(1000);
    authenticate(value.email, value.password);
  };

  return <LoginForm form={loginForm} onSubmit={onSubmit} />;
};
