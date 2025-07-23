import useAuth from '@/shared/hooks/use-auth';
import { zodResolver } from '@hookform/resolvers/zod';
import { SubmitHandler, useForm } from 'react-hook-form';
import { LoginForm } from './components/LoginForm';
import { LoginFormSchema, defaultValues, loginFormSchema } from './loginFormSchema';

export interface FormData {
  email: string;
  password: string;
}

const LoginPage = () => {
  const { signIn } = useAuth();
  const loginForm = useForm<LoginFormSchema>({
    mode: 'onSubmit',
    defaultValues,
    resolver: zodResolver(loginFormSchema)
  });

  const onSubmit: SubmitHandler<LoginFormSchema> = async (values) => {
    signIn(values);
  };

  return <LoginForm form={loginForm} onSubmit={onSubmit} />;
};

export default LoginPage;
