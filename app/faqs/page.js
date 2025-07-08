'use client';
import React from 'react';

const FAQsPage = () => {
  return (
    <div className="m-2 max-w-4xl mx-auto px-4 py-10 bg-gradient-to-br from-green-200 via-white to-blue-200 rounded-xl shadow-md">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h1>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">1. How do I track my order?</h2>
        <p className="text-gray-700 mt-1">{`
          You can track your order by visiting the 'Track Order' section on our website. Enter your Order ID to see the current status.
          Alternatively, you can check the tracking link sent to your email after dispatch.
        `}</p>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">2. What payment methods are accepted?</h2>
        <p className="text-gray-700 mt-1">We accept credit/debit cards, UPI and Net Banking (also additional options available on Razorpay).</p>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">3. Can I modify or cancel my order?</h2>
        <p className="text-gray-700 mt-1">Orders can be modified or canceled within 2 hours of placing them. Please contact support immediately.</p>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">4. What if I receive a damaged item?</h2>
        <p className="text-gray-700 mt-1">Please raise a return request within 48 hours with images of the damaged item.</p>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">5. Do you offer Cash on Delivery?</h2>
        <p className="text-gray-700 mt-1">Yes, we offer COD on select products and locations. Availability is shown during checkout.</p>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">6. How long does delivery take?</h2>
        <p className="text-gray-700 mt-1">Delivery usually takes 3–7 business days, depending on your location and selected shipping method.</p>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">7. Can I return a product if I don’t like it?</h2>
        <p className="text-gray-700 mt-1">Yes, you can return products within 7 days as long as they are unused and in original condition. Exceptions may apply to perishables and discounted items.</p>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">8. Where can I contact support?</h2>
        <p className="text-gray-700 mt-1">You can email us at support@example.com or use the live chat feature on our website during business hours.</p>
      </div>

    </div>
  );
};

export default FAQsPage;
