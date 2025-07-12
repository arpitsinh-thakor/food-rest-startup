'use client';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart, selectCartItems, selectCartSubtotal } from '../store/features/cartSlice';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { set } from 'mongoose';
import Loader from './Shimmers/Loader';

const OrderSummaryCard = ({
  taxRate = 0.18,
  shippingFee = 200,
}) => {
  const router = useRouter();
  const dispatch = useDispatch();

  const user = useSelector((state) => state?.user?.user);
  const userEmail = user?.email || '';
  const userId = user?.id || '';
  const cartItems = useSelector(selectCartItems);



  const [addresses, setAddresses] = useState([]);
  const [addressIndex, setAddressIndex] = useState(0);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [phoneNumber, setPhoneNumber] = useState(user?.phoneNumber || '');
  const [redirecting, setRedirecting] = useState(false);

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
    if (!code) {
      setDiscount(0);
      return;
    }

    const checkCoupon = async () => {
      try {
        const response = await fetch(`/api/coupon/apply-coupon`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ code: code}),
        });

        if (!response.ok) {
          throw new Error('Failed to apply coupon');
        }

        const data = await response.json();
        if (data.valid === true && data.discountPercentage > 0) {
          setDiscount(data.discountPercentage);
          setCouponError('');
        } else {
          setDiscount(0);
          setCouponError('Invalid or expired coupon code');
        }
      } catch (error) {
        console.error('Error applying coupon:', error);
        setCouponError('Failed to apply coupon. Please try again.');
      }
    }

    checkCoupon();
    setCouponCode(code);
  };

  const fetchAddresses = async () => {
    try {
      const response = await fetch(`/api/profile/getAddresses?email=${userEmail}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        cache: 'no-cache',
      });
      if (!response.ok) throw new Error('Failed to fetch addresses');
      const data = await response.json();
      setAddresses(data.addresses || defaultAddresses);
    } catch (error) {
      console.error('Error fetching addresses:', error);
    }
  }

  useEffect(() => {
    if (userEmail){
      fetchAddresses();
    }
  }, [userEmail]);

  const handleAddressSelectIndex = (e) => {
    //set index to current selected address
    const selectedIndex = e.target.value;
    if (selectedIndex === 'add_new') {
      router.push('/profile');
    } else {
      setAddressIndex(selectedIndex);
    }
  }

 const onPlaceOrder = async () => {
  if (finalTotal <= 0 || addressIndex < 0 || addressIndex >= addresses.length || !paymentMethod || !phoneNumber) {
    alert('Missing required fields!');
    return;
  }

  if (!phoneNumber.match(/^\d{10}$/)) {
    alert('Please enter a valid 10-digit phone number');
    return;
  }

  const selectedAddress = addresses[addressIndex];
  if (!selectedAddress?.addressLine1) {
    alert('Invalid address');
    return;
  }

  if (!userId || !userEmail) {
    alert('User information missing');
    return;
  }

  const items = cartItems.map(item => ({
    productId: item.id,
    productName: item.productName,
    quantity: item.cartQuantity,
    price: item.price
  }));

  const orderDetails = {
    userId,
    email: userEmail,
    items,
    totalAmount: finalTotal.toFixed(2),
    originalPrice: totalAmount.toFixed(2),
    phoneNumber: phoneNumber,
    shippingAddress: selectedAddress,
    paymentMethod,
    paymentStatus: 'Pending',
    discount,
    discountAmount: discountAmount.toFixed(2),
    taxAmount: taxAmount.toFixed(2),
    orderDate: new Date(),
    status: 'Pending',
    couponCode: couponCode.trim().toUpperCase(),
    shippingAmount: shippingFee,
  };

  try{
    const response = await fetch('/api/order/createOrder', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderDetails),
    });

    if(response.status === 429) {
      toast.error('Too many requests, please try again later.');
      return;
    }

    if (!response.ok) {
      throw new Error('Failed to place order');
      return;
    }

    const data = await response.json();
    const orderId = data.orderId;;
    if (!orderId) {
      throw new Error('Order ID not returned');
    }

    const amount = finalTotal.toFixed(2)
    initiateRazorpayPayment(
      orderId,
      amount
    ); 
  }
  catch (error) {
    console.error('Error placing order:', error);
    toast.error('Failed to place order. Please try again.');
    return;
  };
  }

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const initiateRazorpayPayment = async (orderId, amount) => {
    // console.log('Initiating Razorpay payment for order:', orderId, 'Amount:', amount);
  try {
    const response = await fetch('/api/payment/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, amount, userId, userEmail }),
    });

    const { order } = await response.json();

    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'SwadVeda',
      description: 'Order Payment',
      order_id: order.id,
      prefill:{
        name: user.firstName + ' ' + user.lastName,
        email: userEmail,
        contact: phoneNumber,
      },
      notes: {
        orderId: orderId,
        userId: userId,
        userEmail: userEmail,
        name: user.firstName + ' ' + user.lastName,
        phoneNumber: phoneNumber,
      },
      handler: async function (response) {
        // ✅ On success: update payment status
        const verify = await fetch('/api/payment/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpayOrderId: response.razorpay_order_id,
            razorpaySignature: response.razorpay_signature,
          }),
        });

        const verifyData = await verify.json();
        if (verifyData.success) {
          setRedirecting(true);
          toast.success('Payment successful! Redirecting to confirmation...');
          dispatch(clearCart());
          router.push(`/order-confirmation/${orderId}`);
          setRedirecting(false);
        }
        else {
          toast.error('Payment verification failed. Please try again.');
        }
      },
    };

    const rzp = new Razorpay(options);
    rzp.open();
  } catch (err) {
    console.error('Error during Razorpay flow:', err);
    toast.error('Payment initiation failed');
  }
};

    

  if (redirecting) {
    return(
        <div className="w-full h-screen flex items-center justify-center">
          <Loader msg={"Redirecting to your order confirmation......"}/>
        </div>
    )
  }

  return (
    <div className="bg-white p-6 rounded shadow-md w-full max-w-sm">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Order Summary</h2>

      {/* Address Section */}
      <div className="border-t border-gray-300 py-2">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-700">DELIVERY ADDRESS</label>
          <select
            value={addressIndex}
            onChange={handleAddressSelectIndex}
            className="bg-white px-2 py-2 border rounded focus:outline-none text-sm text-gray-800"
          >
            {addresses && addresses.map((addr, idx) => (
              <option key={idx} value={idx} className='bg-white text-gray-600'>
                {`${addr.addressLine1}, ${addr.addressLine2 || ''}, ${addr.city || ''}, ${addr.state || ''}, ${addr.zipCode || ''}, ${addr.country || ''}`}
              </option>
            ))}
            <option className='bg-white text-gray-600'  
              value="add_new">Add New Address? Click here.</option>
          </select>

        </div>
      </div>

      {/* Phone Number Section */}
      <div className="border-t border-gray-300 py-2 mt-3">
        <label className="text-sm font-semibold text-gray-700 block mb-2">
          PHONE NUMBER
        </label>
        <input
          type="text"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="Enter your phone number"
          className="w-full px-3 py-2 border rounded text-sm bg-white"
        />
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
        className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded transition cursor-pointer"
      >
        Place Order
      </button>
    </div>
  );
};

export default OrderSummaryCard;
