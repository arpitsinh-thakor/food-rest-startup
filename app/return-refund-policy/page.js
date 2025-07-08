'use client';
import React from 'react';

const ReturnRefundPolicyPage = () => {
  return (
    <div className="m-2 max-w-4xl mx-auto px-4 py-10 bg-gradient-to-br from-green-200 via-white to-blue-200 rounded-xl shadow-md">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Return & Refund Policy</h1>

      <p className="text-gray-700 mb-4">
        We want you to be happy with your purchase. If you’re not satisfied, we’re here to help.
      </p>

      <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Returns</h2>
      <p className="text-gray-700 mb-4">
        You have 7 days to return an item from the date you received it. To be eligible for a return, your item must be unused and in the same condition that you received it, with original packaging and invoice.
      </p>

      <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">How to Initiate a Return</h2>
      <ol className="list-decimal list-inside text-gray-700 mb-4">
        <li>{`
          Log in to your account and go to the 'Orders' section.
        `}</li>
        <li>{`
          Select the order containing the item you wish to return and click on 'Return Item'.
        `}</li>
        <li>Upload images (if required) and mention a valid reason for return.</li>
        <li>Our team will review the request and schedule a pickup if eligible.</li>
      </ol>

      <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Refunds</h2>
      <p className="text-gray-700 mb-4">
        Once we receive your returned item, we will inspect it and notify you of the status of your refund. If approved, a refund will be initiated to your original payment method within 7–10 business days.
      </p>

      <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Exceptions</h2>
      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>Perishable goods such as food, flowers, or personal care items cannot be returned.</li>
        <li>Items purchased during clearance sales or with special coupons are non-refundable.</li>
        <li>Gift cards and downloadable software products are also non-returnable.</li>
      </ul>

      <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Exchanges</h2>
      <p className="text-gray-700 mb-4">
        In certain cases, we allow direct exchanges for the same item if it is defective or damaged. Please contact support within 48 hours of delivery to request an exchange.
      </p>

      <p className="text-gray-600 text-sm mt-6">
        Still need help? Contact our support team at <a href="mailto:support@example.com" className="text-blue-600 underline">support@example.com</a> or visit the Help Center.
      </p>
    </div>
  );
};

export default ReturnRefundPolicyPage;
