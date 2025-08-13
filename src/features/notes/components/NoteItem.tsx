import { Notes } from '#velite';
import { Card, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui';
import { PATH } from '@/shared/lib/path';
import { FC } from 'react';
import { Link } from 'react-router';

type NoteItemProps = {
  note: Notes;
};

const NoteItem: FC<NoteItemProps> = ({ note }) => {
  return (
    <Link className='w-full cursor-pointer' to={PATH.toNoteItem(note.slugAsParams)}>
      <Card>
        <CardHeader>
          <CardTitle>{note.title}</CardTitle>
          {note.description && <CardDescription>{note.description}</CardDescription>}
        </CardHeader>
      </Card>
    </Link>
  );
};

export default NoteItem;
