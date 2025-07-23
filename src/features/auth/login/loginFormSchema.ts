import { z } from 'zod';

const loginFormSchema = z.object({
  email: z.string({ required_error: 'Please select email to login' }).trim().email(),
  password: z.string().trim().min(1)
});

type LoginFormSchema = z.infer<typeof loginFormSchema>;

const defaultValues: LoginFormSchema = {
  email: '',
  password: ''
};

export { defaultValues, loginFormSchema, type LoginFormSchema };
