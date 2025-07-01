import React from 'react';
import { ordersData } from '../utils/constants';
import OrderCard from '../components/OrderCard';

const Orders = () => {
  return (
    <div className="w-full p-4  mx-auto 
   bg-gradient-to-r from-[#ff9a56] to-[#ffb366]
    flex items-center justify-center min-h-screen
    ">
      <div className='w-2/3'>
        <h1 className="text-3xl text-white mt-4 font-bold mb-6 text-center">Your Orders</h1>
        <div className="flex flex-col gap-2">
          {ordersData.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Orders;
