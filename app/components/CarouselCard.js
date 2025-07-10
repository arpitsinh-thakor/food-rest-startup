'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CarouselCard = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = images.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 3000); // Slower auto-slide for better UX

    return () => clearInterval(interval);
  }, [total]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full mx-auto mb-3 border-b pb-2 border-gray-200">

      {/* Image Container */}
      <div className="relative w-full h-[250px] sm:h-[280px] md:h-[300px] lg:h-[320px] overflow-hidden ">
          {
            images[currentIndex].url && (
              <Image
                src={images[currentIndex].url}
                alt={`Carousel Image ${currentIndex + 1}`}
                width={800}
                height={300}
                className="object-cover w-full h-full transition-transform duration-500 ease-in-out"
              />
            )
          }
        </div>

      {/* Navigation Dots & Buttons */}
      <div className="flex items-center justify-center gap-2 mt-2">
        {/* Prev Button */}
        <button
          onClick={handlePrev}
          className="bg-white p-1 rounded-full shadow-md hover:bg-gray-100 transition cursor-pointer"
        >
          <ChevronLeft className="w-3 h-3 sm:w-3 sm:h-3 text-gray-600" />
        </button>

        {/* Dots */}
        <div className="flex gap-1">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ${
                index === currentIndex ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          className="bg-white p-1 rounded-full shadow-md hover:bg-gray-100 transition cursor-pointer"
        >
          <ChevronRight className="w-3 h-3 sm:w-3 sm:h-3 text-gray-600" />
        </button>
      </div>
    </div>
  );
};

export default CarouselCard;
