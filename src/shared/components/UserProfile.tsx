import { useStore } from '@/store/useStore';
import { ProfileImage } from './ProfileImage';
import { makeUppercaseLetter } from '../lib/utils';

export const UserProfile = () => {
  const currentUser = useStore.use.currentUser();
  const username = makeUppercaseLetter(currentUser?.email?.split('@')[0] || 'unknown');
  return (
    <>
      <ProfileImage src='https://github.com/shadcn.png' email={currentUser?.email} />
      <div className='grid flex-1 text-left text-sm leading-tight'>
        <span className='truncate font-semibold'>{`${username}'s Dashboard`}</span>
        <span className='truncate text-xs'>{currentUser?.email}</span>
      </div>
    </>
  );
};
