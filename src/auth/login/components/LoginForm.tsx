import { FC } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Form,
  FormField,
  FormItem,
  FormLabel,
  Select,
  FormControl,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  FormMessage,
  Button,
  Input
} from '@/shared/components/ui';
import { ProfileImage } from '@/shared/components/ProfileImage';
import { SubmitHandler, useForm } from 'react-hook-form';
import { LoginFormSchema } from '../loginFormSchema';
import { useStore } from '@/store/useStore';

type LoginFormProps = {
  form: ReturnType<typeof useForm<LoginFormSchema>>;
  onSubmit: SubmitHandler<LoginFormSchema>;
};

export const LoginForm: FC<LoginFormProps> = ({ form, onSubmit }) => {
  const {
    control,
    formState: { isSubmitting }
  } = form;

  const allUsers = useStore.use.usersList();

  return (
    <div className='flex min-h-svh w-full items-center justify-center p-6 md:p-10'>
      <div className='w-full max-w-sm'>
        <div className='flex flex-col gap-4'>
          <Card>
            <CardHeader className='flex items-center justify-center gap-2'>
              <ProfileImage className='h-10 w-10' src='https://github.com/shadcn.png' email='ss' />
              <div>
                <CardTitle className='text-2xl'>Welcome Back</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className='flex flex-col gap-3'>
                  <FormField
                    control={control}
                    name='email'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Select Email</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          disabled={isSubmitting}
                        >
                          <FormControl className='w-full'>
                            <SelectTrigger>
                              <SelectValue placeholder='Choose email to login' />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {allUsers.map((user) => (
                              <SelectItem key={user.id} value={user.email!}>
                                {user.email}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={control}
                    name='password'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input
                            type='password'
                            placeholder='******'
                            onChange={field.onChange}
                            value={field.value}
                            disabled={isSubmitting}
                            autoComplete='off'
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button disabled={isSubmitting} type='submit' className='w-full'>
                    Login
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
