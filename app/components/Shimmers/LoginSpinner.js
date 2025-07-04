import React from 'react';

const LoginSpinner = () => {
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gray-900">
      <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
    </div>
  );
};

export default LoginSpinner;
