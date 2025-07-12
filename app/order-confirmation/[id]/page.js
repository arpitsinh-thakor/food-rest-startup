'use client';
import Loader from '@/app/components/Shimmers/Loader';
import React, { use, useEffect, useRef, useState } from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import InvoiceDocument from '@/app/components/pdf/InvoiceDocument';

const OrderConfirmationIdPage = ({ params }) => {
  const { id } = use(params);

  const [orderDetails, setOrderDetails] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const invoiceRef = useRef();

  const fetchOrderDetails = async () => {
    if (!id) {
      setError("Order ID is required");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`/api/order/getOrderDetails?id=${id}`);
      const data = await response.json();

      if (!response.ok || !data?.order) {
        throw new Error("Order not found");
      }

      setOrderDetails(data.order);
    } catch (err) {
      setError("Failed to fetch order details.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadInvoice = () => {
    const printContents = invoiceRef.current.innerHTML;
    const win = window.open('', '', 'height=800,width=600');
    win.document.write('<html><head><title>Invoice</title></head><body>');
    win.document.write(printContents);
    win.document.write('</body></html>');
    win.document.close();
    win.print();
  };

  useEffect(() => {
    fetchOrderDetails();
  }, [id]);

  if (loading) return (
    <div className="w-full h-screen flex items-center justify-center">
      <Loader msg={"Loading Your Order......"} />
    </div>
  );

  if (error) return <div className="text-center py-10 text-red-500">{error}</div>;

  return (
    <div className="max-w-3xl w-full mx-auto p-6 bg-gradient-to-r from-green-100 to-green-50 border border-green-200 rounded-md shadow-md mt-6 mb-6">

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-green-600">Thank you for your order!</h1>

        <div className="flex gap-2">
          {/* <button
            onClick={handleDownloadInvoice}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded shadow"
          >
            Print Invoice
          </button> */}

          {orderDetails && (
            <PDFDownloadLink
              document={<InvoiceDocument order={orderDetails} />}
              fileName={`Invoice_${id}.pdf`}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm rounded shadow"
            >
              {({ loading }) => (loading ? 'Preparing Invoice...' : 'Download Invoice')}
            </PDFDownloadLink>
          )}
        </div>
      </div>

      <p className="text-gray-700 mb-6">Your Order ID: <span className="font-medium">{id}</span></p>

      <div ref={invoiceRef}>
        {/* Order Summary */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold border-b pb-1 mb-2">Order Summary</h2>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
              <p><strong>Name:</strong> {orderDetails.userId.firstName} {orderDetails.userId.lastName}</p>
              <p><strong>Email:</strong> {orderDetails.email}</p>
              <p><strong>Date:</strong> {new Date(orderDetails.orderDate).toLocaleDateString("en-IN")}</p>
              <p><strong>Phone:</strong> {orderDetails.phoneNumber}</p>
              <p><strong>Payment:</strong> {orderDetails.paymentMethod}</p>
              <p><strong>Status:</strong> {orderDetails.status}</p>
              <p><strong>Total:</strong> ₹{orderDetails.totalAmount}</p>
              <p><strong>Discount:</strong> ₹{orderDetails.discountAmount}</p>
              <p><strong>Discount Percent:</strong> ₹{orderDetails.discount}</p>
              <p><strong>Tax:</strong> ₹{orderDetails.taxAmount}</p>
            </div>
          </div>

          {/* Shipping Address */}
          <div>
            <h2 className="text-xl font-semibold border-b pb-1 mb-2">Shipping Address</h2>
            <div className="text-sm text-gray-700 space-y-1">
              <p>{orderDetails.shippingAddress.addressLine1}</p>
              {orderDetails.shippingAddress.addressLine2 && <p>{orderDetails.shippingAddress.addressLine2}</p>}
              <p>{orderDetails.shippingAddress.city}, {orderDetails.shippingAddress.state} {orderDetails.shippingAddress.zipCode}</p>
              <p>{orderDetails.shippingAddress.country}</p>
            </div>
          </div>

          {/* Ordered Items */}
          <div>
            <h2 className="text-xl font-semibold border-b pb-1 mb-3">Items Ordered</h2>
            <ul className="space-y-4">
              {orderDetails.items.map((item, idx) => (
                <li key={idx} className="flex items-center gap-4">
                  <div className="text-sm text-gray-700">
                    <p className="font-medium">{item.productName}</p>
                    <p>Qty: {item.quantity}</p>
                    <p>Price: ₹{item.price}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationIdPage;
