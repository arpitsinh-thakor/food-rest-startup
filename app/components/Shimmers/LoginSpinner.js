import React from 'react';

const LoginSpinner = () => {
  return (
    <div className="w-full h-full flex items-center justify-center bg-gray-700">
      <div className="w-30 h-30 border-8 border-white border-t-transparent rounded-full animate-spin" />
    </div>
  );
};

export default LoginSpinner;
