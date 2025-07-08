'use client';
import React from 'react';

const PrivacyPolicyPage = () => {
  return (
    <div className="m-2 max-w-4xl mx-auto px-4 py-10 bg-gradient-to-br from-green-200 via-white to-blue-200 rounded-xl shadow-md">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Privacy Policy</h1>

      <p className="text-gray-700 mb-4">
        Your privacy is important to us. This privacy policy explains what personal data we collect and how we use it to improve your shopping experience.
      </p>

      <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">1. Information We Collect</h2>
      <p className="text-gray-700 mb-4">
        We collect personal information such as your name, email address, phone number, shipping/billing address, and payment details. We also collect non-personal data like browser type, device information, and IP address.
      </p>

      <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">2. How We Use Your Information</h2>
      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>To process and deliver your orders</li>
        <li>To provide customer support and updates on order status</li>
        <li>To personalize your shopping experience</li>
        <li>To send promotional offers (you can opt out anytime)</li>
        <li>To improve our website functionality and services</li>
      </ul>

      <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">3. Sharing Your Data</h2>
      <p className="text-gray-700 mb-4">
        We do not sell your data. We only share information with trusted third-party partners like payment gateways, logistics providers, and analytics tools—strictly for service-related purposes.
      </p>

      <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">4. Cookies & Tracking</h2>
      <p className="text-gray-700 mb-4">
        We use cookies to remember your preferences, track your browsing behavior, and improve site usability. You can manage cookie settings through your browser.
      </p>

      <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">5. Data Security</h2>
      <p className="text-gray-700 mb-4">
        Your data is secured using SSL encryption and protected against unauthorized access. Our systems undergo regular security checks and updates.
      </p>

      <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">6. Your Rights</h2>
      <p className="text-gray-700 mb-4">
        You can request access to, correction, or deletion of your personal data. For such requests, please contact us at privacy@example.com.
      </p>

      <p className="text-gray-600 text-sm mt-6">
        For more information, reach out to our privacy officer at privacy@example.com. By using our website, you agree to the terms of this privacy policy.
      </p>
    </div>
  );
};

export default PrivacyPolicyPage;
