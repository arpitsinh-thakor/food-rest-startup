'use client';
import React from 'react';
import { useSelector } from 'react-redux';
import { selectCartItems } from '../store/features/cartSlice';

const OrderSummaryPopup = ({ visible }) => {
  const cartItems = useSelector(selectCartItems);

  if (!visible) return null;

  return (
    <div className="fixed top-1/3 right-4 transform -translate-y-1/2 z-50 bg-white shadow-xl rounded-lg w-72 p-4 border border-gray-300 animate-fade-in-up">
      <h3 className="font-bold text-lg mb-2 text-gray-800">Cart Summary</h3>
      <div className="max-h-48 overflow-y-auto">
        {[...cartItems]
          .slice()
          .reverse()
          .map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center text-sm py-1 border-b last:border-none"
            >
              <span>{item.productName}</span>
              <span>x{item.cartQuantity}</span>
            </div>
        ))}
      </div>
    </div>
  );
};

export default OrderSummaryPopup;
