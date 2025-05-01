import React, { FC } from 'react';
import { AnyFieldApi } from '@tanstack/react-form';

interface FieldInfoProps {
  fieldApi?: AnyFieldApi;
  message?: string;
}

export const FieldInfo: FC<FieldInfoProps> = ({ fieldApi, message }) => {
  if (fieldApi || message) {
    return <p className='text-red-500 text-sm'>{fieldApi?.state.meta.errors || message}</p>;
  }

  return null;
};
