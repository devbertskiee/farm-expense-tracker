import { appConfig } from '@/config/app.config';
import { ProfileImage } from '@/shared/components/ProfileImage';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/shared/components/ui';
import { useAppStore } from '@/store/useStore';
import { Loader2 } from 'lucide-react';
import { FC } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { LoginFormSchema } from '../loginFormSchema';

type LoginFormProps = {
  form: ReturnType<typeof useForm<LoginFormSchema>>;
  onSubmit: SubmitHandler<LoginFormSchema>;
};

export const LoginForm: FC<LoginFormProps> = ({ form, onSubmit }) => {
  const {
    control,
    formState: { isSubmitting }
  } = form;

  const allUsers = useAppStore.use.users();

  return (
    <div className='flex min-h-svh w-full items-center justify-center p-6 md:p-10'>
      <div className='w-full max-w-sm'>
        <div className='flex flex-col gap-4'>
          <Card>
            <CardHeader className='flex items-center justify-center gap-1'>
              <ProfileImage className='size-13' src={appConfig.logoUrl} email='email@email.com' />
              <div>
                <CardTitle className=' text-2xl lg:text-3xl  capitalize text-accent-foreground'>
                  Farm Expense
                </CardTitle>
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
                    {isSubmitting && <Loader2 className='animate-spin' />}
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
