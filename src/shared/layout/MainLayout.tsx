import React, { FC, PropsWithChildren } from 'react';

export const MainLayout: FC<PropsWithChildren> = ({ children }) => {
  return (
    <>
      <div>Navbar</div>
      <div>Sidebar</div>
      <main>{children}</main>
    </>
  );
};
