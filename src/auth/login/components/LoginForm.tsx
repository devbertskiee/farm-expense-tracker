import React, { ChangeEvent, ComponentPropsWithoutRef, FC, FormEvent } from 'react';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input
} from '@/shared/components';
import { cn } from '@/shared/lib';
import { Label } from '@radix-ui/react-label';

interface ILoginForm {
  email: string;
  password: string;
  authLoading: boolean;
  error: string | null;
  onEmailChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onPasswordChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: FormEvent) => void;
}

type LoginFormProps = ILoginForm & ComponentPropsWithoutRef<'div'>;

export const LoginForm: FC<LoginFormProps> = ({
  className,
  email,
  password,
  authLoading,
  error,
  onEmailChange,
  onPasswordChange,
  onSubmit,
  ...props
}) => {
  return (
    <div className='flex min-h-svh w-full items-center justify-center p-6 md:p-10'>
      <div className='w-full max-w-sm'>
        <div className={cn('flex flex-col gap-6', className)} {...props}>
          <Card>
            <CardHeader className='text-center'>
              <CardTitle className='text-2xl'>Login</CardTitle>
              <CardDescription>Enter your email below to login</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={onSubmit}>
                <div className='flex flex-col gap-6 text-start'>
                  <div className='grid gap-2'>
                    <Label htmlFor='email'>Email</Label>
                    <Input
                      id='email'
                      type='email'
                      placeholder='example@email.com'
                      required
                      autoComplete='off'
                      value={email}
                      onChange={onEmailChange}
                    />
                  </div>

                  <div className='grid gap-2'>
                    <Label htmlFor='password'>Password</Label>
                    <Input
                      id='password'
                      type='password'
                      placeholder='*******'
                      required
                      autoComplete='off'
                      value={password}
                      onChange={onPasswordChange}
                    />
                  </div>
                  <Button type='submit' className='w-full' disabled={authLoading}>
                    Login
                  </Button>
                </div>
              </form>
            </CardContent>
            {error && <p className='text-red-500 text-sm'>{error}</p>}
            {authLoading && <p>Loading...</p>}
          </Card>
        </div>
      </div>
    </div>
  );
};
