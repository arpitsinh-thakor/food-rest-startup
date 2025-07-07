'use client';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { selectUserId } from '../store/features/userSlice';

const SellerOrders = () => {
  const sellerId = useSelector(selectUserId);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/seller/getOrders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sellerId }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch orders');
      }

      const data = await response.json();
      setOrders(data.orders || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (sellerId) {
      fetchOrders();
    }
  }, [sellerId]);

  const formatCurrency = (amount) =>
    `₹${amount?.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}`;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Product Orders</h1>

      {loading ? (
        <p className="text-gray-500">Loading orders...</p>
      ) : orders.length > 0 ? (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white p-6 rounded-lg shadow border border-gray-200"
            >
              {/* Header */}
              <div className="flex flex-wrap justify-between items-center mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-700">
                    Order ID: <span className="text-gray-900">{order._id}</span>
                  </h3>
                  <p className="text-sm text-gray-500">
                    Date:{' '}
                    {new Date(order.orderDate).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                  <p className="text-sm text-gray-500">Customer: {order.email}</p>
                </div>
                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-white text-sm ${
                      order.status === 'Pending'
                        ? 'bg-yellow-500'
                        : order.status === 'Delivered'
                        ? 'bg-green-600'
                        : order.status === 'Cancelled'
                        ? 'bg-red-500'
                        : 'bg-blue-500'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              {/* Items */}
              <div className="border-t pt-4">
                <h4 className="text-md font-semibold mb-2 text-gray-700">Items Ordered:</h4>
                <ul className="divide-y divide-gray-200">
                  {order.items.map((item) => (
                    <li
                      key={item._id}
                      className="flex justify-between py-2 text-sm text-gray-800"
                    >
                      <span>{item.productName}</span>
                      <span>
                        {item.quantity} × {formatCurrency(item.price)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pricing */}
              <div className="mt-4 border-t pt-4 text-sm space-y-1 text-gray-700">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>{formatCurrency(order.totalAmount)}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Discount:</span>
                  <span>- {formatCurrency(order.discountAmount || 0)}</span>
                </div>
                <div className="flex justify-between text-yellow-700">
                  <span>Tax:</span>
                  <span>+ {formatCurrency(order.taxAmount || 0)}</span>
                </div>
                <div className="flex justify-between font-semibold text-gray-900 border-t pt-2 text-base">
                  <span>Total:</span>
                  <span>
                    {formatCurrency(
                      order.totalAmount - (order.discountAmount || 0) + (order.taxAmount || 0)
                    )}
                  </span>
                </div>
              </div>

              {/* Address & Payment */}
              <div className="border-t pt-4 mt-4 text-sm text-gray-700 space-y-1">
                <p>
                  <strong>Shipping:</strong>{' '}
                  {`${order.shippingAddress.addressLine1}, ${order.shippingAddress.addressLine2}, ${order.shippingAddress.city}, ${order.shippingAddress.state}, ${order.shippingAddress.zipCode}, ${order.shippingAddress.country}`}
                </p>
                <p>
                  <strong>Phone:</strong> {order.phoneNumber}
                </p>
                <p>
                  <strong>Payment:</strong> {order.paymentMethod} (
                  <span
                    className={`${
                      order.paymentStatus === 'Completed'
                        ? 'text-green-600'
                        : 'text-yellow-600'
                    }`}
                  >
                    {order.paymentStatus}
                  </span>
                  )
                </p>
                {order.couponCode && (
                  <p>
                    <strong>Coupon:</strong> {order.couponCode}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-sm">No orders found for your products.</p>
      )}
    </div>
  );
};

export default SellerOrders;
