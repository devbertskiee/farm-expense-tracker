import { Dispatch, FC, SetStateAction } from 'react';
import { cn } from '@/shared/lib/utils';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { NewCycleFormSchema } from '../newCycleFormSchema';
import { useStore } from '@/store/useStore';
import {
  Button,
  Calendar,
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
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Select,
  SelectItem,
  SelectContent,
  SelectTrigger,
  SelectValue
} from '@/shared/components/ui';

type NewCycleFormProps = {
  form: ReturnType<typeof useForm<NewCycleFormSchema>>;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  onSubmit: SubmitHandler<NewCycleFormSchema>;
};

export const NewCycleForm: FC<NewCycleFormProps> = ({ form, open, setOpen, onSubmit }) => {
  const {
    control,
    formState: { isSubmitting }
  } = form;

  const allUsers = useStore.use.usersList();

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        form.reset();
        setOpen(isOpen);
      }}
    >
      <DialogTrigger asChild>
        <Button variant='outline'>New Cycle</Button>
      </DialogTrigger>
      <DialogContent
        className='sm:top-[20%] top-[30%]'
        onEscapeKeyDown={(e) => e.preventDefault()}
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle>Add new Cycle</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='flex flex-col gap-4'>
            <FormField
              control={control}
              name='cycle_name'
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

            <div className='flex justify-center gap-4'>
              <FormField
                control={control}
                name='number_of_heads'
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
                name='initial_capital'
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

            <div className='flex gap-4'>
              <FormField
                control={control}
                name='purchased_date'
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
                          disabled={(date) =>
                            date > new Date() || date < new Date('1900-01-01') || isSubmitting
                          }
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={control}
                name='owner_id'
                render={({ field }) => (
                  <FormItem className='w-full'>
                    <FormLabel htmlFor={field.name}>Owner</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      disabled={isSubmitting}
                    >
                      <FormControl>
                        <SelectTrigger className='w-full'>
                          <SelectValue placeholder='Select owner' />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {allUsers.map((user) => (
                          <SelectItem key={user.id} value={user.id}>
                            {user.email}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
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
              <Button disabled={isSubmitting} type='submit'>
                Create cycle
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
