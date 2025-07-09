'use client';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { selectUserId } from '../store/features/userSlice';

const SellerOrders = () => {
  const sellerId = useSelector(selectUserId);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const [trackingNumber, setTrackingNumber] = useState('');
  const [courierService, setCourierService] = useState('');
  const [estimatedDeliveryDate, setEstimatedDeliveryDate] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');

  const [filteredOrders, setFilteredOrders] = useState([]);
  const [filter, setFilter] = useState('All');
  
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

  useEffect(() => {
    if (filter === 'All') {
      setFilteredOrders(orders);
    } else {
      setFilteredOrders(orders.filter(order => order.status === filter));
    }
  }, [filter, orders]);

  const handleUpdateOrder = async (orderId, updatedFields) => {
    try {
      const response = await fetch('/api/seller/updateOrder', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ orderId, ...updatedFields }),
      });

      if (response.ok) {
        fetchOrders();
      } else {
        console.error('Failed to update status');
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const formatCurrency = (amount) => `₹${amount?.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,')}`;

  const renderStatusFields = (order) => {
    if (order.status === 'Pending') {
      return (
        <div className="mt-4">
          <button
            onClick={() => handleUpdateOrder(order._id, { status: 'Accepted and Preparing' })}
            className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
          >
            Mark as Accepted & Preparing
          </button>
          <button
            onClick={() => handleUpdateOrder(order._id, { status: 'Cancelled' })}
            className="ml-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Cancel Order
          </button>
        </div>
      );
    }

    if (order.status === 'Accepted and Preparing') {
      return (
        <div className="mt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Tracking Number</label>
            <input
              type="text"
              defaultValue={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              className="w-full px-3 py-2 border rounded mb-2"
            />
            <label className="block text-sm font-medium mb-1">Courier Service</label>
            <input
              type="text"
              defaultValue={courierService}
              onChange={(e) => setCourierService(e.target.value)}
              className="w-full px-3 py-2 border rounded mb-2"
            />
            <label className="block text-sm font-medium mb-1">Estimated Delivery Date</label>
            <input
              type="date"
              defaultValue={estimatedDeliveryDate}
              onChange={(e) => setEstimatedDeliveryDate(e.target.value)}
              className="w-full px-3 py-2 border rounded mb-2"
            />
          </div>
          <button
            onClick={() => handleUpdateOrder(order._id, { 
                                                  status: 'Shipped', 
                                                  trackingNumber, 
                                                  courierService,
                                                  estimatedDeliveryDate})}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Mark as Shipped
          </button>
        </div>
      );
    }

    if (order.status === 'Shipped') {
      return (
        <div className="">
          
          <div>
            <p className="text-sm text-gray-500 mb-2">
              Tracking Number: <span className="text-gray-800">{order.trackingNumber}</span>
            </p>
            <p className="text-sm text-gray-500 mb-2">
              Courier Service: <span className="text-gray-800">{order.courierService}</span>
            </p>
            <p className="text-sm text-gray-500 mb-2">
              Estimated Delivery Date: <span className="text-gray-800">{new Date(order.estimatedDeliveryDate).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}</span>
            </p>
            <label className="block text-sm font-medium mb-1">Delivery Date</label>
            <input
              type="date"
              defaultValue={deliveryDate}
              onChange={(e) => setDeliveryDate(e.target.value)}
              className="w-full px-3 py-2 border rounded"
            />
          </div>
            <button
              onClick={() => handleUpdateOrder(order._id, { status: 'Delivered',
                                                              deliveryDate  
                                                            })}
              className="mt-6 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Mark as Delivered
            </button>
        </div>
      );
    }

    if (order.status === 'Delivered') {
      return (
        <div className="mt-4 flex flex-col gap-2">
          <p className="text-green-600 font-semibold">Order has been delivered.</p>
          <p className="text-sm text-gray-500 mt-2">
            Delivery Date: <span className="text-gray-800">{new Date(order.deliveryDate).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}</span>
          </p>
          <p className="text-sm text-gray-500 mb-2">
              Tracking Number: <span className="text-gray-800">{order.trackingNumber}</span>
            </p>
            <p className="text-sm text-gray-500 mb-2">
              Courier Service: <span className="text-gray-800">{order.courierService}</span>
            </p>
            <p className="text-sm text-gray-500 mb-2">
              Estimated Delivery Date: <span className="text-gray-800">{new Date(order.estimatedDeliveryDate).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}</span>
            </p>
        </div>
      );
    }

    if (order.status === 'Cancelled') {
      return <p className="mt-4 text-red-500 font-semibold">Order was cancelled.</p>;
    }

    return null;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <div className='flex flex-row justify-between items-center mb-6'>
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Product Orders</h1>
      <div className="mb-4">
        <select
          className=" px-3 py-2 border rounded bg-white text-gray-700"
          value={filter}
          onChange={(e) => {
            setFilter(e.target.value);
            if (e.target.value === 'All') {
              setFilteredOrders(orders);
            } else {
              setFilteredOrders(orders.filter(order => order.paymentStatus === e.target.value));
            }
          }}
        >
          <option value="All">All Orders</option>
          <option value="Pending">Pending</option>
          <option value="Accepted and Preparing">Accepted and Preparing</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading orders...</p>
      ) : filteredOrders.length > 0 ? (
        <div className="space-y-6">
          {filteredOrders.map((order) => (
            <div key={order._id} className="bg-white p-6 rounded-lg shadow border border-gray-200">
              <div className="flex flex-wrap justify-between items-center mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-700">
                    Order ID: <span className="text-gray-900">{order._id}</span>
                  </h3>
                  <p className="text-sm text-gray-500">
                    Date: {new Date(order.orderDate).toLocaleDateString('en-IN', {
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
                        : order.status === 'Accepted and Preparing'
                        ? 'bg-orange-500'
                        : order.status === 'Shipped'
                        ? 'bg-blue-500'
                        : order.status === 'Delivered'
                        ? 'bg-green-600'
                        : 'bg-red-500'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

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

              <div className="border-t pt-4 mt-4 text-sm text-gray-700 space-y-1">
                <p>
                  <strong>Shipping:</strong> {`${order.shippingAddress.addressLine1}, ${order.shippingAddress.addressLine2}, ${order.shippingAddress.city}, ${order.shippingAddress.state}, ${order.shippingAddress.zipCode}, ${order.shippingAddress.country}`}
                </p>
                <p>
                  <strong>Phone:</strong> {order.phoneNumber}
                </p>
                <p>
                  <strong>Payment:</strong> {order.paymentMethod} (
                  <span
                    className={
                      order.paymentStatus === 'Completed'
                        ? 'text-green-600'
                        : 'text-yellow-600'
                    }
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
                {renderStatusFields(order)}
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