import { Button } from '@/shared/components';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/shared/components/ui/dialog';
import { withForm } from '@/shared/hooks';
import { Dispatch, FormEvent, SetStateAction } from 'react';
import { defaultCycleForm } from '../NewCycle';

type NewCycleFormProps = {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  onSubmit: (e: FormEvent) => void;
};

export const NewCycleForm = withForm({
  props: {} as NewCycleFormProps,
  render: function Render({ form, open, setOpen, onSubmit }) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <Button onClick={() => setOpen(true)}>Add Cycle</Button>
        <DialogContent
          className='top-[10%] sm:max-w-xl'
          onEscapeKeyDown={(e) => e.preventDefault()}
          onInteractOutside={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle>Add new Cycle</DialogTitle>
          </DialogHeader>

          <form onSubmit={onSubmit}>
            <div className='flex justify-center gap-2 mb-4'>
              <div>
                <form.AppField
                  name='cycle_name'
                  children={(field) => (
                    <field.TextFieldInput
                      type='text'
                      placeholder='Cycle Name'
                      labelName='Cycle Name'
                    />
                  )}
                />
              </div>
              <div>
                <form.AppField
                  name='initial_capital'
                  children={(field) => (
                    <field.TextFieldInput type='number' labelName='Initial Capital' />
                  )}
                />
              </div>
              <div>
                <form.AppField
                  name='number_of_heads'
                  children={(field) => (
                    <field.TextFieldInput type='number' labelName='Number of Heads' />
                  )}
                />
              </div>
            </div>
            <form.AppForm>
              <form.SubscribeError />
              <form.SubmitButton label='Add Cycle' />
            </form.AppForm>
          </form>
        </DialogContent>
      </Dialog>
    );
  }
});
