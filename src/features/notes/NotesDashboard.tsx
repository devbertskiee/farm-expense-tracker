import { notes, tags } from '#velite';
import PageContainer from '@/shared/components/PageContainer';
import { Button, Separator } from '@/shared/components/ui';
import { Hash } from 'lucide-react';
import NoteItem from './components/NoteItem';

const NotesDashboard = () => {
  if (notes.length == 0) return <div>No notes available</div>;

  return (
    <PageContainer className='max-w-5xl'>
      <Separator className='my-4' />
      <div className='grid grid-cols-[1fr] xl:grid-cols-[300px_1fr] gap-2'>
        <div className='mx-3  lg:border-r-2 lg:pr-4 mt-6 lg:mt-0 flex gap-3 flex-wrap overflow-y-auto items-center content-start'>
          {tags.map((t, index) => (
            <Button key={t.permalink + index} size='sm' variant='outline'>
              <Hash className='text-primary' />
              {t.name}
            </Button>
          ))}
        </div>
        <div className='flex items-center flex-col gap-2 mx-3 lg:mx-0 order-first xl:order-last'>
          {notes.map((note) => (
            <NoteItem key={note.slug} note={note} />
          ))}
        </div>
      </div>
    </PageContainer>
  );
};

export default NotesDashboard;
