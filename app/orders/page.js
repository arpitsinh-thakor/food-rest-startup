'use client';
import React, { useEffect, useState } from 'react';
import OrderCard from '../components/OrderCard';
import { useSelector } from 'react-redux';
import { selectUserEmail } from '../store/features/userSlice';

const Orders = () => {
  const userEmail = useSelector(selectUserEmail);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/order/getOrders?email=${userEmail}`);
      const data = await response.json();
      if (response.ok) {
        setOrders(data.orders);
      } else {
        console.error("Failed to fetch orders:", data.message);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userEmail) {
      fetchOrders();
    }
  }, [userEmail]);

  const filteredOrders = filter === 'All'
    ? orders
    : orders.filter(order => order.paymentStatus === filter);

  if (loading) {
    return (
      <div className="w-full p-4 mx-auto bg-gradient-to-r from-[#ff9a56] to-[#ffb366] flex items-center justify-center min-h-screen">
        <div className="text-white text-lg">Loading orders...</div>
      </div>
    );
  }

  return (
    <div className="w-full p-4 mx-auto bg-gradient-to-r from-[#ff9a56] to-[#ffb366] flex items-center justify-center min-h-screen">
      <div className="w-19/20 sm:w-2/3">
        <h1 className="text-3xl text-white mt-4 font-bold mb-6 text-center">
          Your Orders
        </h1>

        <div className="flex justify-end mb-4">
          <select
            className="p-2 rounded-md bg-white text-gray-700"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Orders</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="Failed">Failed</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          {filteredOrders.length === 0 ? (
            <div className="text-white text-lg text-center">No orders found.</div>
          ) : (
            filteredOrders.map((order) => (
              <OrderCard key={order._id} order={order} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;
