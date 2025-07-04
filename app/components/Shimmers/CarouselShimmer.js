import React from 'react';

const CarouselShimmer = () => {
  return (
    <div className="relative w-full mx-auto mb-3 border-b pb-2 border-gray-200">
      {/* Image placeholder */}
      <div className="w-full h-[250px] sm:h-[280px] md:h-[300px] lg:h-[320px] bg-gray-200 rounded animate-pulse" />

      {/* Dots + buttons placeholder */}
      <div className="flex items-center justify-center gap-2 mt-2">
        <div className="w-6 h-6 bg-gray-300 rounded-full animate-pulse" />
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="w-3 h-3 bg-gray-300 rounded-full animate-pulse"
            />
          ))}
        </div>
        <div className="w-6 h-6 bg-gray-300 rounded-full animate-pulse" />
      </div>
    </div>
  );
};

export default CarouselShimmer;
