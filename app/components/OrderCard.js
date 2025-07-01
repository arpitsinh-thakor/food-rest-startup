'use client';
import React from 'react';

const OrderCard = ({ order }) => {
  const { id, date, totalAmount, items } = order;

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 flex flex-col md:flex-row justify-between gap-6 hover:shadow-lg transition">
      {/* Left section: Order details */}
      <div className="flex-1 min-w-[200px] space-y-2">
        <h2 className="text-xl font-semibold text-gray-800">Order #{id}</h2>
        <p className="text-sm text-gray-500">
          <span className="font-medium text-gray-600">Date:</span>{' '}
          {new Date(date).toLocaleDateString()}
        </p>
        <p className="text-lg font-bold text-green-600">₹{totalAmount}</p>

        <div className="mt-4">
          <h3 className="text-md font-semibold text-gray-800 mb-2">Items:</h3>
          <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
            {items.map((item, index) => (
              <div
                key={index}
                className="flex flex-col gap-1 shadow-sm hover:shadow-md transition
                bg-gray-50 rounded-md px-3 py-2 border border-gray-200"
              >
                <p className="font-medium">{item.name}</p>
                <p className="text-xs text-gray-500">
                  ₹{item.price} × {item.quantity}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right section: Buttons */}
      <div className="flex flex-col gap-3 justify-center md:w-40">
        <button className="bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition cursor-pointer">
          View Details
        </button>
        <button className="bg-emerald-600 text-white py-2 rounded-lg font-medium hover:bg-emerald-700 transition  cursor-pointer">
          Track Order
        </button>
      </div>
    </div>
  );
};

export default OrderCard;
