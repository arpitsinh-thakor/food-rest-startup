// Profile.jsx — formatted, includes state dropdown and safe country binding
'use client';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { toast } from 'react-hot-toast';
import { Trash2 } from 'lucide-react';
import Loader from '@/app/components/Shimmers/Loader';
import { indianStates } from '../utils/constants';

const Profile = () => {
  const email = useSelector((state) => state?.user?.user?.email);

  const [profile, setProfile] = useState(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [loading, setLoading] = useState(true);

  const [newAddress, setNewAddress] = useState({
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'India',
  });

  const fetchProfile = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/profile/getProfile?email=${email}`);
      const data = await res.json();
      const user = data.user;
      setProfile(user);
      setFirstName(user.firstName || '');
      setLastName(user.lastName || '');
      setPhone(user.phone || '');
      setAddress(user.address || []);
    } catch (err) {
      console.error('Error fetching profile:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (email) fetchProfile();
  }, [email, refreshKey]);

  const handleAddAddress = async () => {
    const requiredFields = ['addressLine1', 'city', 'state', 'zipCode', 'country'];
    const missingField = requiredFields.find((key) => !newAddress[key]);
    console.log("newAddress", JSON.stringify(newAddress));

    if (missingField) {
      toast.error(`Please fill ${missingField} field`);
      return;
    }

    if (!/^[1-9][0-9]{5}$/.test(newAddress.zipCode)) {
      toast.error('Invalid ZIP code format');
      return;
    }

    try {
      const res = await fetch('/api/profile/addAddress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: profile._id, newAddress }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success('Address added successfully!');
        setNewAddress({ addressLine1: '', addressLine2: '', city: '', state: '', zipCode: '', country: 'India' });
        setRefreshKey((prev) => prev + 1);
      } else {
        toast.error(data.message || 'Failed to add address.');
      }
    } catch (err) {
      toast.error('An error occurred while adding the address.');
    }
  };

  const handleDeleteAddress = async (addressId) => {
    try {
      const res = await fetch('/api/profile/deleteAddress', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: profile._id, addressId }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success('Address deleted!');
        setRefreshKey((prev) => prev + 1);
      } else {
        toast.error(data.message || 'Failed to delete address.');
      }
    } catch (err) {
      toast.error('Error deleting address');
    }
  };

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <Loader msg="Loading My Profile......" />
      </div>
    );
  }

  return (
    <div className="w-full mx-auto p-6 bg-gradient-to-r from-[#ff9a56] to-[#ffb366] shadow-lg min-h-screen flex flex-col items-center justify-center text-gray-800 font-sans">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">My Profile</h1>

      <div className="w-11/12 sm:w-2/3 bg-white shadow rounded-xl p-6">
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
            <input value={firstName} readOnly className="w-full border px-4 py-2 rounded bg-gray-100" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
            <input value={lastName} readOnly className="w-full border px-4 py-2 rounded bg-gray-100" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input value={email} readOnly className="w-full border px-4 py-2 rounded bg-gray-100" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input value={phone} readOnly className="w-full border px-4 py-2 rounded bg-gray-100" />
          </div>
        </div>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-4">Saved Addresses</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {address.length === 0 && <p className="text-gray-500">No addresses added yet.</p>}
          {address.map((addr) => (
            <div key={addr._id} className="border rounded-lg bg-gray-50 p-4 relative shadow-sm hover:shadow-md transition-shadow duration-200">
              <button
                onClick={() => handleDeleteAddress(addr._id)}
                className="absolute top-2 right-2 text-red-600 hover:text-red-800 hover:cursor-pointer"
              >
                <Trash2 size={18} />
              </button>
              <p><span className="font-medium">Line 1:</span> {addr.addressLine1}</p>
              <p><span className="font-medium">Line 2:</span> {addr.addressLine2 || 'N/A'}</p>
              <p><span className="font-medium">City:</span> {addr.city}</p>
              <p><span className="font-medium">State:</span> {addr.state}</p>
              <p><span className="font-medium">Zip Code:</span> {addr.zipCode}</p>
              <p><span className="font-medium">Country:</span> {addr.country}</p>
            </div>
          ))}
        </div>

        <h2 className="text-xl font-semibold text-gray-800 mt-10 mb-4">Add New Address</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <input
            placeholder="Address Line 1"
            value={newAddress.addressLine1}
            onChange={(e) => setNewAddress({ ...newAddress, addressLine1: e.target.value })}
            className="border px-4 py-2 rounded"
          />
          <input
            placeholder="Address Line 2"
            value={newAddress.addressLine2}
            onChange={(e) => setNewAddress({ ...newAddress, addressLine2: e.target.value })}
            className="border px-4 py-2 rounded"
          />
          <input
            placeholder="City"
            value={newAddress.city}
            onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
            className="border px-4 py-2 rounded"
          />
          <select
            value={newAddress.state}
            onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
            className="border px-4 py-2 rounded"
          >
            <option value="">Select State</option>
            {indianStates.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <input
            placeholder="ZIP Code"
            value={newAddress.zipCode}
            onChange={(e) => setNewAddress({ ...newAddress, zipCode: e.target.value })}
            className="border px-4 py-2 rounded"
            maxLength={6}
          />
          <input
            placeholder="Country"
            value={newAddress.country}
            readOnly
            className="border px-4 py-2 rounded bg-gray-100"
          />
        </div>
        <div className="flex justify-end mt-4">
          <button
            onClick={handleAddAddress}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Add Address
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
