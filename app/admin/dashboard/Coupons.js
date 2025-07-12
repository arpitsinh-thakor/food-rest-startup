'use client';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-hot-toast';

const Coupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    code: '',
    discountPercentage: '',
    expirationDate: '',
    usageLimit: 1,
  });

  const fetchCoupons = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/coupon');
      const data = await res.json();
      setCoupons(data || []);
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch coupons');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/coupon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error();
      toast.success('Coupon created!');
      setForm({ code: '', discountPercentage: '', expirationDate: '', usageLimit: 1 });
      fetchCoupons();
    } catch {
      toast.error('Failed to create coupon');
    }
  };

  const toggleActive = async (id, isActive) => {
    try {
      const res = await fetch(`/api/admin/coupon/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !isActive }),
      });
      if (!res.ok) throw new Error();
      fetchCoupons();
    } catch {
      toast.error('Failed to update status');
    }
  };

  const deleteCoupon = async (id) => {
    try {
      const res = await fetch(`/api/admin/coupon/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      toast.success('Coupon deleted');
      fetchCoupons();
    } catch {
      toast.error('Failed to delete coupon');
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-semibold text-center text-indigo-600">Manage Coupons</h2>

      {/* Create Form */}
      <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Coupon Code</label>
            <input
            type="text"
            placeholder="Coupon Code"
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
            className="p-2 border rounded w-full"
            required
          />
        </div>
        <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Discount Percentage</label>
            <input
              type="number"
                placeholder="Discount Percentage"
                value={form.discountPercentage}
                onChange={(e) => setForm({ ...form, discountPercentage: e.target.value })}
                className="p-2 border rounded w-full"
                required
            />
        </div>
        <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Expiration Date</label>
            <input
              type="date"
              value={form.expirationDate}
              onChange={(e) => setForm({ ...form, expirationDate: e.target.value })}
              className="p-2 border rounded w-full"
              required
            />
        </div>
        <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">Usage Limit</label>
            <input
                type="number"
                min="1"
                value={form.usageLimit}
                onChange={(e) => setForm({ ...form, usageLimit: e.target.value })}
                className="p-2 border rounded w-full"
                required
            />
        </div>
        <button
          type="submit"
          className="col-span-full md:col-span-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded"
        >
          Create Coupon
        </button>
      </form>

      {/* Coupon List */}
      {loading ? (
        <p className="text-center text-gray-400">Loading coupons...</p>
      ) : coupons.length === 0 ? (
        <p className="text-center text-gray-500">No coupons available.</p>
      ) : (
        <ul className="space-y-4">
          {coupons.map((coupon) => (
            <li key={coupon._id} className="border rounded p-4 flex flex-col md:flex-row md:justify-between items-start md:items-center gap-4 bg-white shadow-sm">
              <div>
                <p className="font-semibold text-lg">{coupon.code}</p>
                <p className="text-sm text-gray-600">
                  {coupon.discountPercentage}% off | Expires: {new Date(coupon.expirationDate).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-500">
                  Usage: {coupon.usedCount}/{coupon.usageLimit}
                </p>
                <p className={`text-xs mt-1 ${coupon.isActive ? 'text-green-600' : 'text-red-500'}`}>
                  {coupon.isActive ? 'Active' : 'Inactive'}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => toggleActive(coupon._id, coupon.isActive)}
                  className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm"
                >
                  {coupon.isActive ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  onClick={() => deleteCoupon(coupon._id)}
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Coupons;
