import React from 'react';

const LoginShimmer = () => {
  return (
    <div className="bg-gray-900 p-6 max-w-md mx-auto animate-pulse space-y-4">
      <div className="h-6 bg-gray-300 rounded w-1/2" />
      <div className="h-10 bg-gray-300 rounded w-full" />
      <div className="h-10 bg-gray-300 rounded w-full" />
    </div>
  );
};

export default LoginShimmer;
