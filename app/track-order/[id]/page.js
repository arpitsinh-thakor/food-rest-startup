'use client'
import Link from 'next/link';
import React, { use, useState, useEffect } from 'react'

const TrackOrderIdPage = ({params}) => {

    const { id } = use(params);
    const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await fetch(`/api/order/getOrderDetails?id=${id}`);
        if (!response.ok) {
          throw new Error('Order not found');
        }
        const data = await response.json();
        setOrder(data.order);
      } catch (error) {
        console.error('Error fetching order:', error);
      }
    }
    fetchOrder();
  }, [id]);

  const getCourierTrackingLink = (courierService, trackingNumber) => {
  switch (courierService.toLowerCase()) {
    case 'delhivery':
      return `https://www.delhivery.com/track/package/${trackingNumber}`;
    case 'bluedart':
      return `https://www.bluedart.com/trackdartresult?trackfor=0&trackno=${trackingNumber}`;
    case 'ekart':
      return `https://ekartlogistics.com/shipment-tracking/${trackingNumber}`;
    default:
      return `#`; // fallback
  }
};


  return (
    <div className="w-full p-4 mx-auto 
    bg-gradient-to-r from-[#ff9a56] to-[#ffb366]
    flex items-center justify-center min-h-screen">
      <div className='w-2/3'>
        <h1 className="text-3xl text-white mt-4 font-bold mb-6 text-center">Track Your Order</h1>
        <p className="text-white text-lg mb-4">Order ID: {id}</p>
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5">
          <p className="text-gray-700">Tracking information for order ID: {id} will be displayed here.</p>
          {order ? (
            <div className="mt-4">
              <h2 className="text-xl font-semibold text-gray-800">Order Details</h2>
              <p className="text-sm text-gray-500">Status: {order.status}</p>
              <p className="text-sm text-gray-500">Payment Status: {order.paymentStatus}</p>
              <p className="text-sm text-gray-500">Total Amount: ₹{order.totalAmount}</p>
              <p className="text-sm text-gray-500">Courier Service: {order.courierService}</p>
              <p className="text-sm text-gray-500">Tracking Number: {order.trackingNumber}</p>
              <p className="text-sm text-gray-500">Estimated Delivery Date: {new Date(order.estimatedDeliveryDate).toLocaleDateString("en-IN")}</p>
              <p className="text-sm text-gray-500">Delivery Date: {order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString("en-IN") : 'Not delivered yet'}</p>
              
              <Link
                href={getCourierTrackingLink(order.courierService, order.trackingNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline mt-4"
              >
                {`Track Your Order - ${order.courierService} - ${order.trackingNumber}`}
              </Link>



            </div>
          ) : (
            <p className="text-red-600">Order not found or tracking information is not available.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default TrackOrderIdPage