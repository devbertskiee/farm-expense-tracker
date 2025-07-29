import {
  Button,
  Calendar,
  DialogClose,
  DialogFooter,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/shared/components/ui';
import { cn, makeUppercaseLetter } from '@/shared/lib/utils';
import { format } from 'date-fns';
import { CalendarIcon, Loader2 } from 'lucide-react';
import { FC } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { ExpenseFormSchema } from '../expenseFormSchema';
import { ExpenseType } from '../service/api';

type ExpenseFormProps = {
  form: ReturnType<typeof useForm<ExpenseFormSchema>>;
  onSubmit: SubmitHandler<ExpenseFormSchema>;
  isEditing?: boolean;
};

const expenseType: { key: string; value: ExpenseType }[] = [
  {
    key: 'feeds',
    value: 'feeds'
  },
  {
    key: 'medicine',
    value: 'medicine'
  },
  {
    key: 'other',
    value: 'other'
  }
];

const ExpenseForm: FC<ExpenseFormProps> = ({ form, onSubmit, isEditing = false }) => {
  const {
    control,
    formState: { isSubmitting, isDirty }
  } = form;
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='flex flex-col gap-4'>
        <FormField
          control={control}
          name='expenseName'
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor={field.name}>Expense Name</FormLabel>
              <FormControl>
                <Input
                  type='text'
                  id={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder='Expense Name'
                  disabled={isSubmitting}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className='flex justify-center items-center gap-4'>
          <FormField
            control={control}
            name='expenseType'
            render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel htmlFor={field.name}>Expense Type</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className='w-full'>
                      <SelectValue placeholder='Select owner' />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {expenseType.map((type) => (
                      <SelectItem key={type.key} value={type.value}>
                        {makeUppercaseLetter(type.value)}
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
            name='quantity'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor={field.name}>Quantity</FormLabel>
                <FormControl>
                  <Input
                    type='number'
                    id={field.name}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder='Quantity'
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name='totalAmount'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor={field.name}>Total Amount</FormLabel>
                <FormControl>
                  <Input
                    type='number'
                    id={field.name}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder='Total Amount'
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={control}
          name='datePurchased'
          render={({ field }) => (
            <FormItem className='w-full'>
              <FormLabel htmlFor={field.name}>Date Purchased</FormLabel>
              <Popover modal>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={'outline'}
                      className={cn(
                        'pl-3 text-left font-normal',
                        !field.value && 'text-muted-foreground'
                      )}
                    >
                      {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                      <CalendarIcon className='ml-auto h-4 w-4 opacity-50' />
                    </Button>
                  </FormControl>
                </PopoverTrigger>

                <PopoverContent className='w-auto p-0' align='start'>
                  <Calendar
                    mode='single'
                    selected={field.value}
                    onSelect={field.onChange}
                    captionLayout='dropdown'
                    startMonth={new Date(2024, 1)}
                    disabled={(date) => date > new Date() || isSubmitting}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className='flex justify-center items-center gap-4'>
          <FormField
            control={control}
            name='description'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor={field.name}>Description</FormLabel>
                <FormControl>
                  <Input
                    type='text'
                    id={field.name}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder='Description'
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name='remarks'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor={field.name}>Remarks</FormLabel>
                <FormControl>
                  <Input
                    type='text'
                    id={field.name}
                    value={field.value || ''}
                    onChange={field.onChange}
                    placeholder='Remarks'
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <DialogFooter className='flex gap-4 flex-col'>
          <DialogClose asChild>
            <Button disabled={isSubmitting} onClick={() => form.reset()} variant='outline'>
              Cancel
            </Button>
          </DialogClose>
          <Button disabled={isSubmitting || !isDirty} type='submit'>
            {isSubmitting && <Loader2 className='animate-spin' />}
            {isEditing ? 'Update Expense' : 'Add Expense'}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
};

export default ExpenseForm;
