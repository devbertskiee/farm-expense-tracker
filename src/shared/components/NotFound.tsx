import notFound from '@/assets/not-found.svg';
import { Link } from 'react-router';
import { PATH } from '../lib/path';
import { Button } from './ui';
const NotFoundPage = () => {
  return (
    <div className='flex flex-col items-center justify-center gap-3 h-full'>
      <img src={notFound} className='size-54 lg:size-84' alt='not-found' />
      <p className='text-2xl'>PAGE NOT FOUND</p>
      <Link to={PATH.toDashboard()}>
        <Button size='default'>Back to Homepage</Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
