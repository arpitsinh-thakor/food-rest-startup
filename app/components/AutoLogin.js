'use client'
import React, { useEffect, useRef } from 'react'
import { useDispatch } from 'react-redux'
import { logout, selectAuthLoading, setAuthLoading, setUser } from '../store/features/userSlice'
import { useSession } from 'next-auth/react'
import { toast } from 'react-hot-toast'

const AutoLogin = ({ children }) => {
  const dispatch = useDispatch();
  const { data: session, status } = useSession();
  const toastShown = useRef(false);

  useEffect(() => {

    dispatch(setAuthLoading(true));

    const token = localStorage.getItem('token');

    const validateToken = async () => {
      try {
        const response = await fetch('/api/auth/validate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) throw new Error('Token validation failed');

        const data = await response.json();
        if (data.valid) {
          dispatch(setUser(data.user));
          if (!toastShown.current) {
              toast.success(`Welcome back, ${data.user.firstName}!`)
              toastShown.current = true
            }
        } else {
          localStorage.removeItem('token');
          dispatch(logout());
        }
      } catch (error) {
        console.error('Error validating token:', error);
        localStorage.removeItem('token');
        dispatch(logout());
      }
    };

    // 1. If token login exists, validate token
    if (token) {
      validateToken().finally(() => dispatch(setAuthLoading(false)));
    }

    // 2. Else if Google session is authenticated
    else if (status === 'authenticated' && session?.user) {
      const user = {
        id: session.user.id,
        email: session.user.email,
        firstName: session.user.firstName,
        lastName: session.user.lastName,
        isSeller: session.user.isSeller,
        isAdmin: session.user.isAdmin,
      };
      dispatch(setUser(user));
      dispatch(setAuthLoading(false));
      
      if (!toastShown.current) {
        toast.success(`Logged in as ${user.firstName} ${user.lastName} successfully! - GAuth`,
          {
            duration: 3000,
            position: 'top-center',
            style: {
              background: '#fff',     // White background
              color: '#111827',       // Tailwind's gray-900 for text
              border: '1px solid #e5e7eb', // Tailwind's gray-200 for subtle border
              padding: '12px 16px',
              borderRadius: '8px',
            },
          }
        )
        toastShown.current = true
      }
    }

    // 3. Else if status is unauthenticated and no token, logout
    else if (status === 'unauthenticated') {
      localStorage.removeItem('token');
      dispatch(logout());
      dispatch(setAuthLoading(false));
    }

  }, [session, status, dispatch]);

  return <>{children}</>;
};

export default AutoLogin;
