'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

const AdminDashboard = () => {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [verifiedSellers, setVerifiedSellers] = useState([]);
  const [unverifiedSellers, setUnverifiedSellers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSellers = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/getSellers');
      const data = await res.json();

      setVerifiedSellers(data.verified || []);
      setUnverifiedSellers(data.unverified || []);
    } catch (err) {
      console.error('Failed to fetch sellers:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateSellerStatus = async (sellerId, status) => {
    try {
      const res = await fetch('/api/admin/updateSellerStatus', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sellerId, status }),
      });

      if (!res.ok) throw new Error('Failed to update seller');
      await fetchSellers();
    } catch (err) {
      console.error('Error updating seller status:', err);
    }
  };

  useEffect(() => {
    fetchSellers();
  }, []);

  if (loading || status === 'loading') {
    return <p className="text-center py-10 text-gray-500">Loading...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-6">Admin Dashboard</h1>

      {/* Unverified Sellers */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4 text-red-600">Unverified Sellers</h2>
        {unverifiedSellers.length > 0 ? (
          <ul className="space-y-4">
            {unverifiedSellers.map((seller) => (
              <li key={seller._id} className="p-4 border rounded shadow-sm bg-white">
                <p className="font-medium">{seller.firstName} {seller.lastName}</p>
                <p className="text-sm text-gray-600">{seller.email}</p>
                <button
                  onClick={() => updateSellerStatus(seller._id, true)}
                  className="mt-2 px-4 py-1 bg-green-600 hover:bg-green-700 text-white rounded"
                >
                  Verify Seller
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No unverified sellers found.</p>
        )}
      </section>

      {/* Verified Sellers */}
      <section>
        <h2 className="text-xl font-semibold mb-4 text-green-700">Verified Sellers</h2>
        {verifiedSellers.length > 0 ? (
          <ul className="space-y-4">
            {verifiedSellers.map((seller) => (
              <li key={seller._id} className="p-4 border rounded shadow-sm bg-white">
                <p className="font-medium">{seller.firstName} {seller.lastName}</p>
                <p className="text-sm text-gray-600">{seller.email}</p>
                <p className="text-sm text-gray-500">Phone: {seller.phone || 'N/A'}</p>
                <button
                  onClick={() => updateSellerStatus(seller._id, false)}
                  className="mt-2 px-4 py-1 bg-red-600 hover:bg-red-700 text-white rounded"
                >
                  Unverify Seller
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No verified sellers found.</p>
        )}
      </section>
    </div>
  );
};

export default AdminDashboard;
