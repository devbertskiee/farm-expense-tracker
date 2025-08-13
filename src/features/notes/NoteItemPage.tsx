import { notes } from '#velite';
import PageContainer from '@/shared/components/PageContainer';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Separator
} from '@/shared/components/ui';
import { format } from 'date-fns';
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
      <Card className='w-full lg:w-5xl p-0 m-auto bg-sidebar'>
        <CardHeader>
          <CardTitle className='flex lg:items-center gap-2 lg:gap-0 font-sans justify-between text-3xl lg:text-4xl flex-col lg:flex-row text-accent-foreground'>
            <p>{note.title}</p>
            <span className='text-sm font-normal text-muted-foreground'>
              Published {format(note.date, 'PPP')}
            </span>
          </CardTitle>
          {note.description && (
            <CardDescription className='text-[16px]'>{note.description}</CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <Separator className='mb-3' />
          <Mdx code={note.body} />
        </CardContent>
      </Card>
    </PageContainer>
  );
};

export default NoteItemPage;
