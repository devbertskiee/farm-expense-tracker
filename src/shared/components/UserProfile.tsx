import { appConfig } from '@/config/app.config';
import { useAppStore } from '@/store/useStore';
import { makeUppercaseLetter } from '../lib/utils';
import { ProfileImage } from './ProfileImage';

export const UserProfile = () => {
  const currentUser = useAppStore.use.currentUser();
  const username = makeUppercaseLetter(currentUser?.email?.split('@')[0] || 'unknown');
  return (
    <>
      <ProfileImage className='h-13 w-8' src={appConfig.logoUrl} email={currentUser?.email} />
      <div className='grid flex-1 text-left text-sm leading-tight cursor-pointer'>
        <span className='truncate font-semibold'>{`${username}'s Dashboard`}</span>
        <span className='truncate text-xs'>{currentUser?.email}</span>
      </div>
    </>
  );
};
