'use client';
import React, { useState } from 'react';

const TrackOrderPage = () => {
  const [orderId, setOrderId] = useState('');
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTrackingData(null);

    try {
      // Replace with actual API call
      await new Promise((res) => setTimeout(res, 1000));

      if (orderId === '123456') {
        setTrackingData({
          status: 'Shipped',
          expectedDelivery: '2025-07-12',
          lastUpdated: '2025-07-08',
          courier: 'Delhivery',
        });
      } else {
        setError('Order not found. Please check your Order ID.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="m-2 max-w-3xl mx-auto px-4 py-10 bg-gradient-to-br from-green-100 via-white to-blue-100 rounded-xl shadow-md">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Track Your Order</h1>

      <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4 mb-6">
        <input
          type="text"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder="Enter your Order ID"
          className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          disabled={loading}
        >
          {loading ? 'Tracking...' : 'Track Order'}
        </button>
      </form>

      {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

      {trackingData && (
        <div className="bg-white rounded-md p-4 border border-gray-200">
          <p className="text-lg text-gray-800 mb-2">Status: <span className="font-semibold text-blue-700">{trackingData.status}</span></p>
          <p className="text-gray-700">Courier: {trackingData.courier}</p>
          <p className="text-gray-700">Expected Delivery: {trackingData.expectedDelivery}</p>
          <p className="text-gray-700 text-sm mt-2">Last Updated: {trackingData.lastUpdated}</p>
        </div>
      )}
    </div>
  );
};

export default TrackOrderPage;
