import { siteConfig } from '@/config';
import { useStore } from '@/store/useStore';
import { ProfileImage } from './ProfileImage';

export const UserProfile = () => {
  const currentUser = useStore.use.currentUser();
  return (
    <>
      <ProfileImage src='https://github.com/shadcn.png' email={currentUser?.email} />
      <div className='grid flex-1 text-left text-sm leading-tight'>
        <span className='truncate font-semibold'>{siteConfig.owner}</span>
        <span className='truncate text-xs'>{currentUser?.email}</span>
      </div>
    </>
  );
};
