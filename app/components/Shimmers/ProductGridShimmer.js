import React from 'react';

const ProductGridShimmer = ({ count = 8 }) => {
  return (
    <>
        <h1 className="px-4 text-3xl text-gray-900 font-bold text-left mt-5 mb-7 ml-1 animate-pulse">
            Loading Products...
        </h1>
        <div className="w-full p-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 animate-pulse">
        {Array.from({ length: count }).map((_, idx) => (
            <div
            key={idx}
            className="bg-white rounded-xl shadow p-3 flex flex-col space-y-3"
            >
            <div className="h-40 bg-gray-200 rounded w-full" />
            <div className="h-4 bg-gray-300 rounded w-3/4 mx-auto" />
            <div className="h-4 bg-gray-300 rounded w-1/2 mx-auto" />
            <div className="h-8 bg-gray-300 rounded w-full" />
            </div>
        ))}
        </div>
    </>
  );
};

export default ProductGridShimmer;
