'use client';
import { useRouter } from 'next/navigation';
import React from 'react';

const OrderCard = ({ order }) => {
  const router = useRouter()
  const { _id , totalAmount, items } = order;

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 flex flex-col md:flex-row justify-between gap-6 hover:shadow-lg transition">
      {/* Left section: Order details */}
      <div className="flex-1 min-w-[200px] space-y-2">
        <h2 className="text-xl font-semibold text-gray-800 
          overflow-hidden text-ellipsis whitespace-nowrap
          "
          >Order #{_id}</h2>
        <p className="text-sm text-gray-500">
          {order.paymentStatus === 'Pending' ? (
            <span className="text-yellow-600 font-medium">Pending</span>
          ) : order.paymentStatus === 'Completed' ? (
            <span className="text-green-600 font-medium">Completed </span>
          ) : (
            <span className="text-red-600 font-medium">Failed</span>
          )
          }</p>
        <p className="text-sm text-gray-500">
          {
            order.status === 'Pending' ? (
              <span className="text-yellow-600 font-medium">Order is pending</span>
            ) : order.status === 'Accepted and Preparing' ? (
              <span className="text-blue-600 font-medium">Order is being prepared</span>
            ) : order.status === 'Shipped' ? (
              <span className="text-orange-600 font-medium">Order has been shipped</span>
            ) : order.status === 'Delivered' ? (
              <span className="text-green-600 font-medium">Order has been delivered</span>
            ) : (
              <span className="text-red-600 font-medium">Order has been cancelled</span>
            ) 
          }
        </p>
        <p className="text-sm text-gray-500">
          <span className="font-medium text-gray-600">Date:</span>{' '}
          {new Date(order.orderDate).toLocaleDateString("en-IN")}
        </p>
        <p className="text-lg font-bold text-green-600">Total: ₹ {totalAmount}</p>

        <div className="mt-4">
          <h3 className="text-md font-semibold text-gray-800 mb-2">Items:</h3>
          <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
            {items.map((item, index) => (
              <div
                key={index}
                className="flex flex-col gap-1 shadow-sm hover:shadow-md transition
                bg-gray-50 rounded-md px-3 py-2 border border-gray-200"
              >
                <p className="font-medium">{item.productName}</p>
                <p className="text-xs text-gray-500">
                  ₹{item.price} × {item.quantity} = {item.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right section: Buttons */}
      <div className="flex flex-col gap-3 justify-center md:w-40">
        <button 
          className="bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition cursor-pointer"
          onClick={() => router.push(`/order-confirmation/${_id}`)}
          >
          View Details
        </button>
        {order.status !== 'Cancelled' ? <button 
          className="bg-emerald-600 text-white py-2 rounded-lg font-medium hover:bg-emerald-700 transition  cursor-pointer"
          onClick={() => router.push(`/track-order/${_id}`)}
          >
          Track Order
        </button>
        : null}
      </div>
    </div>
  );
};

export default OrderCard;
