'use client';
import React, { useState } from 'react';

const Profile = () => {
  const [profile, setProfile] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'John@example.com',
    phone: '9876543210',
  });

  const [addresses, setAddresses] = useState([
    '123 Main Street, Ahmedabad, Gujarat',
    'Flat 502, Green Residency, Mumbai, Maharashtra',
  ]);

  const [defaultAddressIndex, setDefaultAddressIndex] = useState(0);
  const [newAddress, setNewAddress] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSaveProfile = () => {
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const handleAddAddress = () => {
    if (newAddress.trim()) {
      setAddresses([...addresses, newAddress.trim()]);
      setNewAddress('');
    }
  };

  const handleDeleteAddress = (index) => {
    const updated = addresses.filter((_, i) => i !== index);
    setAddresses(updated);
    if (defaultAddressIndex === index) {
      setDefaultAddressIndex(0);
    } else if (defaultAddressIndex > index) {
      setDefaultAddressIndex(defaultAddressIndex - 1);
    }
  };

  const handleEditAddress = (index) => {
    setNewAddress(addresses[index]);
    setEditingIndex(index);
  };

  const handleUpdateAddress = () => {
    if (newAddress.trim()) {
      const updated = [...addresses];
      updated[editingIndex] = newAddress.trim();
      setAddresses(updated);
      setNewAddress('');
      setEditingIndex(null);
    }
  };

  const handleSetDefault = (index) => {
    setDefaultAddressIndex(index);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-[#ff9a56] to-[#ffb366] px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-center mb-6">Your Profile</h1>

        {/* Profile Form */}
        <div className="space-y-5 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">First Name</label>
              <input
                type="text"
                name="firstName"
                value={profile.firstName}
                onChange={handleProfileChange}
                disabled={!isEditing}
                className={`mt-1 block w-full px-4 py-2 border ${
                  isEditing ? 'border-blue-400' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-2 ${
                  isEditing ? 'focus:ring-blue-500' : ''
                }`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={profile.lastName}
                onChange={handleProfileChange}
                disabled={!isEditing}
                className={`mt-1 block w-full px-4 py-2 border ${
                  isEditing ? 'border-blue-400' : 'border-gray-300'
                } rounded-md shadow-sm focus:outline-none focus:ring-2 ${
                  isEditing ? 'focus:ring-blue-500' : ''
                }`}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleProfileChange}
              disabled={!isEditing}
              className={`mt-1 block w-full px-4 py-2 border ${
                isEditing ? 'border-blue-400' : 'border-gray-300'
              } rounded-md shadow-sm focus:outline-none focus:ring-2 ${
                isEditing ? 'focus:ring-blue-500' : ''
              }`}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={profile.phone}
              onChange={handleProfileChange}
              disabled={!isEditing}
              className={`mt-1 block w-full px-4 py-2 border ${
                isEditing ? 'border-blue-400' : 'border-gray-300'
              } rounded-md shadow-sm focus:outline-none focus:ring-2 ${
                isEditing ? 'focus:ring-blue-500' : ''
              }`}
            />
          </div>
        </div>

        {/* Edit/Save Buttons */}
        <div className="mb-6 flex justify-center gap-4">
          {isEditing ? (
            <>
              <button
                onClick={handleSaveProfile}
                className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-300 text-gray-800 px-5 py-2 rounded hover:bg-gray-400 transition"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
            >
              Edit Profile
            </button>
          )}
        </div>

        {/* Address List */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Saved Addresses</h2>
          <ul className="space-y-3">
            {addresses.map((address, index) => (
              <li
                key={index}
                className={`flex justify-between items-center bg-gray-100 p-3 rounded-md ${
                  index === defaultAddressIndex ? 'border-2 border-blue-500' : ''
                }`}
              >
                <span className="flex-1">
                  {address}
                  {index === defaultAddressIndex && (
                    <span className="ml-2 text-blue-600 text-xs font-medium bg-blue-100 px-2 py-0.5 rounded-full">
                      Default
                    </span>
                  )}
                </span>
                <div className="flex gap-2 ml-2">
                  <button
                    onClick={() => handleSetDefault(index)}
                    className="text-blue-600 hover:underline text-sm"
                  >
                    Make Default
                  </button>
                  <button
                    onClick={() => handleEditAddress(index)}
                    className="text-green-600 hover:underline text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteAddress(index)}
                    className="text-red-600 hover:underline text-sm"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Add/Edit Address Input */}
          <div className="mt-4 flex gap-2">
            <input
              type="text"
              value={newAddress}
              onChange={(e) => setNewAddress(e.target.value)}
              placeholder="Enter new address"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm"
            />
            {editingIndex !== null ? (
              <button
                onClick={handleUpdateAddress}
                className="bg-yellow-500 text-white px-4 rounded hover:bg-yellow-600"
              >
                Update
              </button>
            ) : (
              <button
                onClick={handleAddAddress}
                className="bg-green-600 text-white px-4 rounded hover:bg-green-700"
              >
                Add
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
