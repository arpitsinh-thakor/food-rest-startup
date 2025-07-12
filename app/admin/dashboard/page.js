'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import VerifiedSellers from './VerifiedSellers';
import UnverifiedSellers from './UnverifiedSellers';
import Coupons from './Coupons';
import CarouselAdmin from './Carousel';

const AdminDashboard = () => {
  const { status } = useSession();
  const [verifiedSellers, setVerifiedSellers] = useState([]);
  const [unverifiedSellers, setUnverifiedSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('unverified');

  useEffect(() => {
    fetchSellers();
  }, []);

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

  const updateSellerStatus = async (id, status) => {
    try {
      await fetch('/api/admin/updateSellerStatus', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sellerId: id, status }),
      });
      await fetchSellers();
    } catch (err) {
      console.error('Failed to update seller status:', err);
    }
  };

  if (loading || status === 'loading') return <p className="text-center py-10">Loading...</p>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-6">Admin Dashboard</h1>

      {/* Tab Menu */}
      <div className="flex justify-center gap-4 mb-6">
        {['unverified sellers', 'verified sellers', 'coupons', 'carousel'].map((key) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`px-4 py-2 rounded ${
              tab === key ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'
            }`}
          >
            {key.charAt(0).toUpperCase() + key.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'unverified sellers' && (
        <UnverifiedSellers sellers={unverifiedSellers} onVerify={updateSellerStatus} />
      )}
      {tab === 'verified sellers' && (
        <VerifiedSellers sellers={verifiedSellers} onUnverify={updateSellerStatus} />
      )}
      {tab === 'coupons' && <Coupons />}
      {
        tab === 'carousel' && <CarouselAdmin />
      }
    </div>
  );
};

export default AdminDashboard;
