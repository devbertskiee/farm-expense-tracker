import React, { FC, PropsWithChildren } from 'react';
import { AuthContextProvider } from './AuthContext';

export const AppProvider: FC<PropsWithChildren> = ({ children }) => {
  return <AuthContextProvider>{children}</AuthContextProvider>;
};
