import { useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import { PropsWithChildren, useEffect } from 'react';

const ProtectedRoute = ({ children }: PropsWithChildren) => {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') router.replace('/login');
  }, [status, router]);

  return status === 'authenticated' ? <>{children}</> : null;
};

export default ProtectedRoute;
