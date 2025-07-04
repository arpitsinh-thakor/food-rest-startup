import React from 'react';

const LoginShimmer = () => {
  return (
    <div className="w-full space-y-6 animate-pulse">
      {/* Heading shimmer */}
      <div className="h-6 bg-gray-300 rounded w-1/2 mx-auto" />

      {/* Email field */}
      <div className="h-12 bg-gray-200 rounded w-full" />

      {/* Password field */}
      <div className="h-12 bg-gray-200 rounded w-full" />

      {/* Login button */}
      <div className="h-12 bg-gray-300 rounded w-full" />

      {/* Divider */}
      <div className="h-[1px] bg-gray-200 w-full" />

      {/* Google button shimmer */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gray-300 rounded-full" />
        <div className="h-6 bg-gray-300 rounded w-3/4" />
      </div>
    </div>
  );
};

export default LoginShimmer;
