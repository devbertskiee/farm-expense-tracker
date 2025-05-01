import React, { ComponentPropsWithoutRef, FC } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from './ui';
import { cn } from '../lib';

type ProfileImageProps = {
  src: string;
  email: string | undefined;
};

export const ProfileImage: FC<ComponentPropsWithoutRef<typeof Avatar> & ProfileImageProps> = ({
  className,
  src,
  email,
  ...props
}) => {
  return (
    <Avatar className={cn('h-8 w-8 rounded-full', className)} {...props}>
      <AvatarImage src={src} alt={email} />
      <AvatarFallback className='rounded-lg'>{email?.slice(0, 2).toUpperCase()}</AvatarFallback>
    </Avatar>
  );
};
