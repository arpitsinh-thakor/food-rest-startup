'use client';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectCartSubtotal } from '../store/features/cartSlice';

const OrderSummaryCard = ({
  address = '',
  onChangeAddress = () => {},
  paymentMethod = 'Cash On Delivery',
  onPaymentChange = () => {},
  taxRate = 0.18,
  shippingFee = 0,
  onPlaceOrder = () => {},
}) => {
  const defaultAddresses = [
    '123 Main St, City, State',
    '456 Elm St, City, State',
    '789 Oak St, City, State',
  ];

  const [addresses, setAddresses] = useState(defaultAddresses);
  const [addressLine, setAddressLine] = useState(address || defaultAddresses[0]);
  const [addingNew, setAddingNew] = useState(false);
  const [newAddress, setNewAddress] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');

  const totalAmount = useSelector(selectCartSubtotal);
  const discountAmount = (totalAmount * discount) / 100;
  const discountedPrice = totalAmount - discountAmount;
  const taxAmount = discountedPrice * taxRate;
  const finalTotal = discountedPrice + taxAmount + shippingFee;

  const fixedPrice = (price) =>
    price.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');

  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    setCouponError('');
    switch (code) {
      case 'SAVE10':
        setDiscount(10);
        break;
      case 'FLAT50':
        setDiscount(50);
        break;
      default:
        setDiscount(0);
        setCouponError('Invalid coupon code');
        break;
    }
  };

  const handleAddressSelect = (e) => {
    const selected = e.target.value;
    if (selected === 'add_new') {
      setAddingNew(true);
      setAddressLine('');
      onChangeAddress('');
    } else {
      setAddressLine(selected);
      setAddingNew(false);
      onChangeAddress(selected);
    }
  };

  const handleAddNewAddress = () => {
    if (newAddress.trim()) {
      setAddresses((prev) => [...prev, newAddress.trim()]);
      setAddressLine(newAddress.trim());
      onChangeAddress(newAddress.trim());
      setNewAddress('');
      setAddingNew(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow-md w-full max-w-sm">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Order Summary</h2>

      {/* Address Section */}
      <div className="border-t border-gray-300 py-2">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-700">DELIVERY ADDRESS</label>
          <select
            value={addingNew ? 'add_new' : addressLine}
            onChange={handleAddressSelect}
            className="bg-white px-2 py-2 border rounded focus:outline-none text-sm text-gray-800"
          >
            {addresses.map((addr, idx) => (
              <option key={idx} value={addr}>
                {addr}
              </option>
            ))}
            <option className='bg-white text-gray-600'
              value="add_new">+ Add New Address</option>
          </select>

          {addingNew && (
            <div className="flex flex-col gap-2">
              <input
                type="text"
                value={newAddress}
                onChange={(e) => setNewAddress(e.target.value)}
                placeholder="Enter new address"
                className="bg-white w-full px-3 py-2 border rounded focus:outline-none text-sm text-gray-800"
              />
              <button
                onClick={handleAddNewAddress}
                className="bg-blue-500 text-white px-3 py-2 text-sm rounded hover:bg-blue-600 transition"
              >
                Save Address
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Payment Section */}
      <div className="border-t w-full border-gray-300 py-1 pb-2 mt-3">
        <label className="w-full text-sm font-semibold text-gray-700">PAYMENT METHOD</label>
        <select
          value={paymentMethod}
          onChange={(e) => onPaymentChange(e.target.value)}
          className="bg-white mt-2 w-full px-3 py-2 border rounded focus:outline-none text-sm text-gray-800"
        >
          <option value="Cash On Delivery">Cash On Delivery</option>
          <option value="Online Payment">Online Payment</option>
          <option value="UPI">UPI</option>
          <option value="Card Payment">Card Payment</option>
          <option value="Wallet">Wallet</option>
        </select>

      </div>

      {/* Coupon Section */}
      <div className="border-t border-gray-300 py-2 mt-3">
        <label className="text-sm font-semibold text-gray-700 block mb-2">COUPON CODE</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            placeholder="Enter coupon"
            className="flex-grow px-3 py-2 border rounded text-sm bg-white"
          />
          <button
            onClick={applyCoupon}
            className="px-4 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600 cursor-pointer"
          >
            Apply
          </button>
        </div>
        {couponError && <p className="text-red-500 text-xs mt-1">{couponError}</p>}
        {discount > 0 && (
          <p className="text-green-600 text-xs mt-1">
            Coupon applied: {discount}% off
          </p>
        )}
      </div>

      {/* Price Breakdown */}
      <div className="border-t border-gray-300 py-2 space-y-1 text-sm mt-3">
        <div className="flex justify-between">
          <span className="text-gray-600">Price</span>
          <span className="text-gray-800 font-medium">₹{fixedPrice(totalAmount)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Discount ({discount}%)</span>
            <span>- ₹{fixedPrice(discountAmount)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-gray-600">Shipping Fee</span>
          <span className="font-medium">
            {shippingFee === 0 ? 'Free' : `+ ₹${shippingFee}`}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Tax ({(taxRate * 100).toFixed(0)}%)</span>
          <span className="text-gray-800 font-medium">+ ₹{taxAmount.toFixed(2)}</span>
        </div>
        <div className="border-t border-gray-300 pt-2 flex justify-between text-lg font-semibold">
          <span>Total Amount:</span>
          <span>₹{finalTotal.toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={onPlaceOrder}
        className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded transition"
      >
        Place Order
      </button>
    </div>
  );
};

export default OrderSummaryCard;
