import { Notes } from '#velite';
import { Button, Card, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui';
import { PATH } from '@/shared/lib/path';
import { Pin } from 'lucide-react';
import { FC } from 'react';
import { Link } from 'react-router';

type NoteItemProps = {
  note: Notes;
};

const NoteItem: FC<NoteItemProps> = ({ note }) => {
  return (
    <Link className='w-full cursor-pointer' to={PATH.toNoteItem(note.slugAsParams)}>
      <Card className='border-l-primary rounded-sm border-l-2'>
        <CardHeader>
          <CardTitle className='flex items-center justify-between'>
            <p className='text-primary'>{note.title}</p>
            {note.isImportant && (
              <Button variant='ghost' className='hover:bg-transparent!'>
                <Pin className='size- text-accent-foreground' />
              </Button>
            )}
          </CardTitle>
          {note.description && <CardDescription>{note.description}</CardDescription>}
        </CardHeader>
      </Card>
    </Link>
  );
};

export default NoteItem;
