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
  PopoverTrigger
} from '@/shared/components/ui';
import { cn } from '@/shared/lib/utils';
import { format } from 'date-fns';
import { CalendarIcon, Loader2 } from 'lucide-react';
import { FC } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { CycleFormSchema } from '../cycleFormSchema';

type CycleFormProps = {
  form: ReturnType<typeof useForm<CycleFormSchema>>;
  onSubmit: SubmitHandler<CycleFormSchema>;
  isEditing?: boolean;
};

export const CycleForm: FC<CycleFormProps> = ({ form, onSubmit, isEditing }) => {
  const {
    control,
    formState: { isSubmitting, isDirty }
  } = form;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='flex flex-col gap-4'>
        <FormField
          control={control}
          name='cycleName'
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor={field.name}>Cycle Name</FormLabel>
              <FormControl>
                <Input
                  type='text'
                  id={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder='Enter cycle name'
                  disabled={isSubmitting}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className='flex justify-center gap-4 lg:gap-6 my-0'>
          <FormField
            control={control}
            name='numberOfHeads'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor={field.name}>Number of Heads</FormLabel>
                <FormControl>
                  <Input
                    type='number'
                    id={field.name}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder='Number of heads'
                    disabled={isSubmitting}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name='initialCapital'
            render={({ field }) => (
              <FormItem>
                <FormLabel htmlFor={field.name}>Initial Capital</FormLabel>
                <FormControl>
                  <Input
                    type='number'
                    id={field.name}
                    value={field.value}
                    onChange={field.onChange}
                    placeholder='Initial capital'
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
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        <DialogFooter className='flex gap-4 flex-col'>
          <DialogClose asChild>
            <Button disabled={isSubmitting} onClick={() => form.reset()} variant='outline'>
              Cancel
            </Button>
          </DialogClose>
          <Button disabled={isSubmitting || !isDirty} type='submit'>
            {isSubmitting && <Loader2 className='animate-spin' />}
            {isEditing ? 'Update Cycle' : 'Add Cycle'}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
};
