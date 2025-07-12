'use client';
import React from 'react';

const VerifiedSellers = ({ sellers, onUnverify }) => {
  if (!sellers.length) return <p className="text-gray-500">No verified sellers found.</p>;

  return (
    <ul className="space-y-4">
      {sellers.map((seller) => (
        <li key={seller._id} className="p-4 border rounded shadow-sm bg-white">
          <p className="font-medium">{seller.firstName} {seller.lastName}</p>
          <p className="text-sm text-gray-600">{seller.email}</p>
          <p className="text-sm text-gray-500">Phone: {seller.phone || 'N/A'}</p>
          <button
            onClick={() => onUnverify(seller._id, false)}
            className="mt-2 px-4 py-1 bg-red-600 hover:bg-red-700 text-white rounded"
          >
            Unverify Seller
          </button>
        </li>
      ))}
    </ul>
  );
};

export default VerifiedSellers;
