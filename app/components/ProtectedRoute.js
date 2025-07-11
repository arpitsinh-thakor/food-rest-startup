// components/ProtectedRoute.js
'use client';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { selectAuthLoading, selectUser } from '../store/features/userSlice';
import Loader from './Shimmers/Loader';

const ProtectedRoute = ({ children }) => {
  const user = useSelector(selectUser);
  const authLoading = useSelector(selectAuthLoading)
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
    }
  }, [user, authLoading]);

  if (authLoading){
    <Loader 
        msg="Loading, please wait..."
    />;
  }
  if (!user) {
    return null
  }

  return children;
};

export default ProtectedRoute;
