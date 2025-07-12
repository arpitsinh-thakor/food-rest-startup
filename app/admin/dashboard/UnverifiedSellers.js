'use client';
import React from 'react';

const UnverifiedSellers = ({ sellers, onVerify }) => {
  if (!sellers.length) return <p className="text-gray-500">No unverified sellers found.</p>;

  return (
    <ul className="space-y-4">
      {sellers.map((seller) => (
        <li key={seller._id} className="p-4 border rounded shadow-sm bg-white">
          <p className="font-medium">{seller.firstName} {seller.lastName}</p>
          <p className="text-sm text-gray-600">{seller.email}</p>
          <button
            onClick={() => onVerify(seller._id, true)}
            className="mt-2 px-4 py-1 bg-green-600 hover:bg-green-700 text-white rounded"
          >
            Verify Seller
          </button>
        </li>
      ))}
    </ul>
  );
};

export default UnverifiedSellers;
