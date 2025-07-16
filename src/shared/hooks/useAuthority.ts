import { useMemo } from 'react';

export const useAuthority = (
  userAuthority: string[] = [],
  authority: string[] = [],
  emptyCheck = false
) => {
  const roleMatched = useMemo(() => {
    return authority.some((role) => userAuthority.includes(role));
  }, [authority, userAuthority]);

  if (userAuthority.length === 0 || authority.length == 0 || typeof authority === 'undefined') {
    return emptyCheck;
  }

  return roleMatched;
};
