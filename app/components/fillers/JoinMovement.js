'use client';
import React from 'react';
import { Instagram } from 'lucide-react';
import Link from 'next/link';

const JoinMovement = () => {
  return (
    <section className="w-full bg-white py-12 px-6 md:px-16 rounded-lg shadow-sm mt-10 mb-5 mx-auto">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
          Join Our Movement
        </h2>
        <p className="text-gray-600 text-md md:text-lg max-w-2xl mx-auto">
          We are more than a brand; we are a community that believes in dreaming big. 
          Thank you for being a part of our story. Share the joy of{' '}
          <span className="font-semibold text-orange-600">SwadVeda</span> with your friends and family.
        </p>

        <div className="mt-6 flex justify-center">
          <Link
            href="https://instagram.com/yourbrand" // Replace with your real link
            target="_blank"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-yellow-500 text-white font-medium px-6 py-3 rounded-full shadow-md hover:scale-105 transition-transform"
          >
            <Instagram size={20} />
            Follow us on Instagram
          </Link>
        </div>
      </div>
    </section>
  );
};

export default JoinMovement;
