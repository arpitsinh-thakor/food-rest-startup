'use client';

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { FcGoogle } from 'react-icons/fc';
import LoginSpinner from '../components/Shimmers/LoginSpinner';

const Login = () => {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await signIn('google', { callbackUrl: '/' });
    } catch (err) {
      console.error('Login failed:', err);
      setLoading(false);
    }
  };

  return (
    <div className="h-fit p-5 flex items-center justify-center bg-gray-50 px-4 rounded-xl">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 space-y-6">
        <h2 className="text-2xl font-bold text-center text-gray-800">Welcome Back</h2>
        <p className="text-center text-sm text-gray-600">Sign In To Continue</p>

        <button
          onClick={handleGoogleLogin}
          disabled={loading}
          className="flex items-center justify-center text-md font-bold w-full py-3 px-4 bg-white border border-gray-300 rounded-lg shadow-sm hover:shadow-md hover:bg-gray-50 transition-all duration-150  text-gray-700 disabled:opacity-60 hover:cursor-pointer"
        >
          {loading ? (
            <LoginSpinner />
          ) : (
            <>
              <FcGoogle className="text-xl mr-3" />
              Sign In With Google
            </>
          )}
        </button>

        <p className="text-xs text-center text-gray-400 mt-4">
          By signing in, you agree to our{' '}
          <span className="underline cursor-pointer text-gray-500">Terms</span> and{' '}
          <span className="underline cursor-pointer text-gray-500">Privacy Policy</span>.
        </p>
      </div>
    </div>
  );
};

export default Login;
