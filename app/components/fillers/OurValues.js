'use client';

import React from 'react';
import Image from 'next/image';
import { coreValuesData } from '@/app/utils/constants';

const OurValues = () => {
  const scrollingData = [...coreValuesData, ...coreValuesData]; // Duplicate for seamless scroll

  return (
    <section className="py-10 ">
      <h2 className="text-3xl font-bold text-center text-gray-900">Our Core Values</h2>
      <p className="text-center text-gray-600 mt-2 mb-5 text-sm sm:text-base">
        What drives us every day to deliver excellence.
      </p>

      {/* ⬇️ This group wraps the animated container AND its children */}
      <div className="relative overflow-hidden h-[320px] group">
        <div className="max-w-6xl mx-auto px-4">
          <div
            className="flex gap-6 animate-marquee motion-safe:group-hover:paused"
            style={{
              minWidth: '200%',
              whiteSpace: 'nowrap',
            }}
          >
            {scrollingData.map((value, index) => (
              <div
                key={index}
                className="flex-shrink-0 flex flex-col gap-3 items-center justify-center text-center
                           w-[200px] h-[300px] p-4
                           bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow whitespace-normal"
              >
                <Image
                  src={value.image}
                  alt={value.title}
                  width={50}
                  height={50}
                  className="w-12 h-12 object-cover rounded-md"
                />
                <h3 className="text-lg font-semibold text-gray-800">{value.title}</h3>
                <p className="text-gray-600 text-sm break-words">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurValues;
