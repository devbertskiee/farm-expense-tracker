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
import { HarvestFormSchema } from '../harvestFormSchema';

type HarvestFormProps = {
  form: ReturnType<typeof useForm<HarvestFormSchema>>;
  onSubmit: SubmitHandler<HarvestFormSchema>;
};

const HarvestForm: FC<HarvestFormProps> = ({ form, onSubmit }) => {
  const {
    control,
    formState: { isSubmitting, isDirty }
  } = form;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='flex flex-col gap-4'>
        <FormField
          control={control}
          name='totalAmount'
          render={({ field }) => (
            <FormItem>
              <FormLabel htmlFor={field.name}>Total Amount</FormLabel>
              <FormControl>
                <Input
                  type='text'
                  id={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder='Enter Total Amount'
                  disabled={isSubmitting}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name='dateHarvested'
          render={({ field }) => (
            <FormItem className='w-full'>
              <FormLabel htmlFor={field.name}>Harvest Date</FormLabel>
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
            Create
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
};

export default HarvestForm;
