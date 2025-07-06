'use client';
import { useEffect, useState } from 'react';
import { auth } from '@/lib/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { toast } from 'react-hot-toast';

const PhoneAuth = ({ onVerified }) => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
  if (typeof window !== 'undefined' && auth && !window.recaptchaVerifier) {
    try {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        'recaptcha-container',
        {
          size: 'invisible',
          callback: () => {},
        }, 
      );
    } catch (error) {
      console.error('RecaptchaVerifier error:', error);
    }
  }
}, []);

  const sendOtp = async () => {
    if (!phone || phone.length !== 10) {
      toast.error('Enter a valid 10-digit phone number');
      return;
    }

    const fullPhone = '+91' + phone;
    const appVerifier = window.recaptchaVerifier;

    try {
      setLoading(true);
      const confirmationResult = await signInWithPhoneNumber(auth, fullPhone, appVerifier);
      window.confirmationResult = confirmationResult;
      setIsOtpSent(true);
      toast.success('OTP sent successfully!');
    } catch (err) {
      console.error(err);
      toast.error(err.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!otp || otp.length < 6) {
      toast.error('Enter a valid 6-digit OTP');
      return;
    }

    try {
      setLoading(true);
      const result = await window.confirmationResult.confirm(otp);
      toast.success('Phone number verified!');
      onVerified?.(result.user.phoneNumber);
    } catch (err) {
      console.error(err);
      toast.error('Invalid or expired OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow p-4 rounded max-w-sm mx-auto">
      {!isOtpSent ? (
        <>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter phone number"
            className="w-full border p-2 rounded mb-3"
          />
          <button
            onClick={sendOtp}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            {loading ? 'Sending...' : 'Send OTP'}
          </button>
        </>
      ) : (
        <>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="w-full border p-2 rounded mb-3"
          />
          <button
            onClick={verifyOtp}
            disabled={loading}
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          >
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </>
      )}

      <div id="recaptcha-container"></div>
    </div>
  );
};

export default PhoneAuth;
