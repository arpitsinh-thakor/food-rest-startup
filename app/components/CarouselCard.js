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
    }, 2000); // Auto-slide every 2 seconds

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
    <div className="relative w-full mx-auto mb-3 mt-5 border-b pb-1.5 border-gray-200">
      {/* Image */}
      <div className="relative  h-40 md:h-48 lg:h-64 overflow-hidden">
       <Image
          src={images[currentIndex].image}
          alt={images[currentIndex].alt}
          fill
          className='object-fill w-full h-full transition-transform duration-500 ease-in-out rounded-lg'
        />
      </div>

      {/* Navigation Buttons */}
      

      {/* Dots Indicator */}
      <div className="flex items-center justify-center space-x-2 mt-1">
        <button
          onClick={handlePrev}
          className="bg-white p-1 rounded-full shadow hover:bg-gray-100 transition cursor-pointer"
        >
        < ChevronLeft className="w-3 h-3" />
        </button>
        {
          images.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-2 h-2 rounded-full ${
              index === currentIndex ? 'bg-blue-500' : 'bg-gray-200'
            } transition`}
          />
          ))
        }
        <button
          onClick={handleNext}
           className="  bg-white p-1 rounded-full shadow hover:bg-gray-100 transition cursor-pointer"
        >
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

export default CarouselCard;
