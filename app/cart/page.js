'use client';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectCartItems } from '../store/features/cartSlice';
import CartCard from '../components/CartCard';
import OrderSummaryCard from '../components/OrderSummaryCard';
import { ArrowDownWideNarrow } from 'lucide-react';

const Cart = () => {
  const cartItems = useSelector(selectCartItems);

  if (cartItems.length === 0) {
    return (
      <div className="bg-gradient-to-r from-[#ff9a56] to-[#ffb366] flex flex-col items-center justify-center h-screen text-center px-4">
        <div className="text-2xl font-bold mb-4">Cart Page</div>
        <div className="text-lg">Your cart is currently empty.</div>
      </div>
    );
  }

  const handleScrollToSummary = () => {
    const summaryElement = document.getElementById('order-summary');
    if (summaryElement) {
      summaryElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-gradient-to-r from-[#ff9a56] to-[#ffb366] min-h-screen px-4 py-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">

        {/* Left: Cart Items */}
        <div className="flex-1">

          {/* Mobile Order Summary Button */}
          <div className="lg:hidden mb-4 flex justify-end">
            <button
              onClick={handleScrollToSummary}
              className="flex flex-row items-center justify-center w-fit px-4 py-2 bg-green-500 hover:bg-green-600 cursor-pointer text-white font-semibold rounded"
            >
              <span>
                <ArrowDownWideNarrow 
                  className="inline ml-2 mr-1" />
                Place Order 
              </span>
            </button>
          </div>

          {/* Responsive Table Header */}
          <div className="overflow-x-auto">
            <div className="min-w-full sm:min-w-[600px] grid grid-cols-10 gap-1 bg-gray-100 text-gray-700 font-semibold px-4 py-2 rounded shadow mb-2 text-sm sm:text-base whitespace-nowrap">
              
              {/* Product Details (spans 7/10) */}
              <div className="col-span-6">
                <span className="block sm:hidden">Product</span>
                <span className="hidden sm:block">Product Details</span>
              </div>

              {/* Subtotal (spans 2/10) */}
              <div className="col-span-3 text-right sm:text-center">
                <span className="block sm:hidden">Subtotal</span>
                <span className="hidden sm:block">Subtotal</span>
              </div>

              {/* Action (spans 1/10) */}
              <div className="col-span-1 text-right sm:text-center">
                <span className="block sm:hidden">Action</span>
                <span className="hidden sm:block">Action</span>
              </div>
            </div>
          </div>

          {/* Cart Items */}
          <ul className="space-y-2">
            {cartItems.map((item) => (
              <li key={item.id} className="bg-gray-300 p-2 rounded shadow">
                <CartCard product={item} />
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Order Summary */}
        <div
          id="order-summary"
          className="pt-4 lg:pt-0 w-full lg:w-[30%] sticky top-10 h-fit"
        >
          <OrderSummaryCard
            address="123 Main St, Ahmedabad"
            paymentMethod="Cash On Delivery"
            shippingFee={180}
            onPlaceOrder={() => alert("Order Placed")}
          />
        </div>
      </div>
    </div>
  );
};

export default Cart;
