import { notes } from '#velite';
import PageContainer from '@/shared/components/PageContainer';
import { formatDate } from '@/shared/lib/utils';
import { Navigate, useParams } from 'react-router';
import { Mdx } from './components/MdxComponent';

const getSlugFromNotes = (slug: string) => {
  return notes.find((note) => note.slugAsParams === slug);
};

const NoteItemPage = () => {
  const params = useParams();
  const slug = params?.slug as string;
  const note = getSlugFromNotes(slug);

  if (!note) {
    return <Navigate to='/not-found' />;
  }

  return (
    <PageContainer className='w-full'>
      <article className='container bg-black/30 rounded-lg px-4 lg:px-8 relative m-auto max-w-3xl py-6 lg:py-10'>
        <div>
          {note.date && (
            <time dateTime={note.date} className='block text-sm text-muted-foreground'>
              Published on {formatDate(note.date)}
            </time>
          )}

          <h2 className='mt-2 inline-block text-4xl font-bold capitalize leading-tight text-primary lg:text-5xl'>
            {note.title}
          </h2>
          {note.description && (
            <h3 className='text-muted-foreground inline-block mb-4'>{note.description}</h3>
          )}
          <Mdx code={note.body} />
        </div>
      </article>
    </PageContainer>
  );
};

export default NoteItemPage;
