import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/shared/components';
import { ProfileImage } from '@/shared/components/ProfileImage';
import { withForm } from '@/shared/hooks';
import React, { FormEvent } from 'react';

type LoginFormProps = {
  adminEmail: string;
  onSubmit: (e: FormEvent) => void;
};

export const LoginForm = withForm({
  props: {} as LoginFormProps,
  render: function Render({ form: loginForm, onSubmit, adminEmail }) {
    return (
      <div className='flex min-h-svh w-full items-center justify-center p-6 md:p-10'>
        <div className='w-full max-w-sm'>
          <div className='flex flex-col gap-4'>
            <Card>
              <CardHeader className='flex items-center justify-center gap-4'>
                <ProfileImage
                  className='h-10 w-10'
                  src='https://github.com/shadcn.png'
                  email={adminEmail}
                />
                <div>
                  <CardTitle className='text-2xl'>Welcome Back</CardTitle>
                  <CardDescription>Login as: {adminEmail}</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={onSubmit}>
                  <div className='flex flex-col gap-4 text-start'>
                    <loginForm.AppField
                      name='password'
                      children={(field) => (
                        <div className='grid gap-2'>
                          <field.TextFieldInput
                            labelName='Password'
                            type='password'
                            placeholder='******'
                            autoFocus
                          />
                        </div>
                      )}
                    />
                    <loginForm.AppForm>
                      <loginForm.SubscribeError />
                      <loginForm.SubmitButton label='Login' />
                    </loginForm.AppForm>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }
});
