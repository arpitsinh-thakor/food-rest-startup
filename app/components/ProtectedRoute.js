'use client';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { selectAuthLoading, selectUser } from '../store/features/userSlice';
import Loader from './Shimmers/Loader';

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const user = useSelector(selectUser);
  const authLoading = useSelector(selectAuthLoading);
  const router = useRouter();

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.push('/login');
      } else if (requireAdmin && !user.isAdmin) {
        router.push('/unauthorized');
      }
    }
  }, [user, authLoading, requireAdmin]);

  if (authLoading) {
    return <Loader msg="Checking Access, please wait..." />;
  }

  if (!user || (requireAdmin && !user.isAdmin)) return null;

  return children;
};

export default ProtectedRoute;
