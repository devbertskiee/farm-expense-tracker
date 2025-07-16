import { useAuthority } from '@/shared/hooks/useAuthority';
import { PropsWithChildren } from 'react';
import { Navigate } from 'react-router';

type AuthorityGuardProps = PropsWithChildren<{
  userAuthority: string[];
  authority: string[];
}>;

const AuthorityGuard = (props: AuthorityGuardProps) => {
  const { userAuthority = [], authority = [], children } = props;
  const roleMatched = useAuthority(userAuthority, authority);
  return <>{roleMatched ? children : <Navigate to='/not-found' />}</>;
};

export default AuthorityGuard;
