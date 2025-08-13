import { notes } from '#velite';
import PageContainer from '@/shared/components/PageContainer';
import NoteItem from './components/NoteItem';

const NotesDashboard = () => {
  if (notes.length == 0) return <div>No notes available</div>;

  return (
    <PageContainer className='max-w-5xl'>
      <div className='grid grid-cols-[1fr] xl:grid-cols-[300px_1fr] gap-2'>
        <div>tags</div>
        <div className='flex items-center flex-col gap-2 order-first xl:order-last'>
          {notes.map((note) => (
            <NoteItem key={note.slug} note={note} />
          ))}
        </div>
      </div>
    </PageContainer>
  );
};

export default NotesDashboard;
